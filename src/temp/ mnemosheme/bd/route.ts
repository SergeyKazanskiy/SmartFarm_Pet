import { NextRequest, NextResponse } from 'next/server';
import YAML from 'yaml';
import { prisma } from '@/lib/prisma';

// ============================================================================
// 1. ТИПЫ ВХОДНОГО ПАКЕТА YAML-ФАЙЛОВ (JSON ИЛИ RAW YAML-СТРОКИ)
// ============================================================================

interface YamlBundlePayload {
  /** Основной файл tech_process_template.yml (текст YAML или распарсенный объект) */
  techProcessYaml?: string | Record<string, any>;
  /** 02_roles_and_instructions.yml */
  rolesYaml?: string | Record<string, any>;
  /** 03_equipment_and_tools.yml */
  equipmentYaml?: string | Record<string, any>;
  /** 05_operations_and_doc_types.yml */
  operationsYaml?: string | Record<string, any>;
  /** Дополнительные YAML-файлы параллельных подпроцессов */
  subprocessesYaml?: Record<string, string | Record<string, any>>;
}

function parseYamlOrObject(input?: string | Record<string, any>): Record<string, any> {
  if (!input) return {};
  if (typeof input === 'string') {
    return (YAML.parse(input) as Record<string, any>) ?? {};
  }
  return input;
}

// ============================================================================
// 2. GET /api/templates/[id] — ЗАГРУЗКА ПОЛНОГО КОМПЛЕКТА ИЗ POSTGRESQL
// ============================================================================

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const format = request.nextUrl.searchParams.get('format'); // 'json' | 'yaml'

    const template = await prisma.processTemplate.findUnique({
      where: { id },
      include: {
        nodes: {
          orderBy: [{ phaseIndex: 'asc' }, { orderInPhase: 'asc' }],
        },
        edges: true,
        roles: true,
        equipment: true,
        toolKits: true,
        documentTypes: true,
        operations: {
          orderBy: { opCode: 'asc' },
        },
      },
    });

    if (!template) {
      return NextResponse.json(
        { error: `Шаблон техпроцесса '${id}' не найден` },
        { status: 404 }
      );
    }

    // Если клиент запросил ?format=yaml — отдаём готовый YAML-пакет для скачивания
    if (format === 'yaml') {
      const yamlObject = {
        meta: {
          template_id: template.id,
          name: template.name,
          industry: template.industry,
          version: template.version,
          applicable_standards: template.applicableStandards,
        },
        enterprise_profile_schema: template.enterpriseSchema,
        capacity_model: template.capacityModel,
        parallel_subprocesses: template.parallelLinks,
        nodes: template.nodes.map((n) => ({
          node_id: n.nodeCode,
          code: n.stageCode,
          title: n.title,
          subtitle: n.subtitle,
          zone_type: n.zoneType,
          ui_position: { x: n.uiPositionX, y: n.uiPositionY },
          phase_index: n.phaseIndex,
          order_in_phase: n.orderInPhase,
          icon: n.icon,
          client_visible: n.clientVisible,
          client_label: n.clientLabel,
          operations_ref: n.operationsRef,
          required_docs_in: n.requiredDocsIn,
          produced_docs_out: n.producedDocsOut,
          gate_rule: n.gateRule,
          parallel_links: n.parallelLinks,
          infographic_scene: n.infographicScene,
        })),
        edges: template.edges.map((e) => ({
          from: e.sourceNodeId,
          to: e.targetNodeId,
          flow_type: e.flowType,
          label: e.label,
        })),
      };

      const yamlString = YAML.stringify(yamlObject, { lineWidth: 120 });
      return new NextResponse(yamlString, {
        status: 200,
        headers: {
          'Content-Type': 'text/yaml; charset=utf-8',
          'Content-Disposition': `attachment; filename="${template.id.toLowerCase()}.yml"`,
        },
      });
    }

    return NextResponse.json({ data: template }, { status: 200 });
  } catch (error) {
    console.error('[GET /api/templates/[id]] Error:', error);
    return NextResponse.json(
      { error: 'Ошибка при загрузке шаблона из базы данных' },
      { status: 500 }
    );
  }
}

// ============================================================================
// 3. PUT /api/templates/[id] — АТОМАРНОЕ СОХРАНЕНИЕ ПАКЕТА YAML В POSTGRESQL
// ============================================================================

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as YamlBundlePayload;

    const mainDoc = parseYamlOrObject(body.techProcessYaml);
    const rolesDoc = parseYamlOrObject(body.rolesYaml);
    const equipDoc = parseYamlOrObject(body.equipmentYaml);
    const opsDoc = parseYamlOrObject(body.operationsYaml);

    const meta = mainDoc.meta ?? {};
    const templateId = meta.template_id || id;

    // Выполняем полную синхронизацию пакета в одной транзакции PostgreSQL
    const savedTemplate = await prisma.$transaction(async (tx) => {
      // 1. Upsert корневого шаблона
      const tpl = await tx.processTemplate.upsert({
        where: { id: templateId },
        create: {
          id: templateId,
          parentTemplateId: meta.parent_template_ref ?? null,
          name: meta.name ?? `Техпроцесс ${templateId}`,
          industry: meta.industry ?? 'general',
          version: String(meta.version ?? '1.0'),
          applicableStandards: meta.applicable_standards ?? [],
          enterpriseSchema: mainDoc.enterprise_profile_schema ?? [],
          capacityModel: mainDoc.capacity_model ?? {},
          parallelLinks: mainDoc.parallel_subprocesses ?? [],
          rawYamlBundle: body as Record<string, any>,
        },
        update: {
          parentTemplateId: meta.parent_template_ref ?? null,
          name: meta.name ?? undefined,
          industry: meta.industry ?? undefined,
          version: meta.version ? String(meta.version) : undefined,
          applicableStandards: mainDoc.applicable_standards ?? undefined,
          enterpriseSchema: mainDoc.enterprise_profile_schema ?? undefined,
          capacityModel: mainDoc.capacity_model ?? undefined,
          parallelLinks: mainDoc.parallel_subprocesses ?? undefined,
          rawYamlBundle: body as Record<string, any>,
        },
      });

      // 2. Обновляем узлы и связи мнемосхемы (если передан techProcessYaml)
      if (Array.isArray(mainDoc.nodes)) {
        await tx.templateNode.deleteMany({ where: { templateId } });
        await tx.templateNode.createMany({
          data: mainDoc.nodes.map((node: any, idx: number) => ({
            templateId,
            nodeCode: node.node_id,
            stageCode: node.code ?? `ЭТАП-${idx + 1}`,
            title: node.title ?? '',
            subtitle: node.subtitle ?? null,
            zoneType: node.zone_type ?? 'clean_workshop',
            uiPositionX: Math.round(node.ui_position?.x ?? idx * 380),
            uiPositionY: Math.round(node.ui_position?.y ?? 160),
            phaseIndex: node.phase_index ?? idx,
            orderInPhase: node.order_in_phase ?? 0,
            icon: node.icon ?? 'Settings',
            clientVisible: node.client_visible ?? true,
            clientLabel: node.client_label ?? null,
            operationsRef: Array.isArray(node.operations_ref) ? node.operations_ref : [],
            requiredDocsIn: Array.isArray(node.required_docs_in) ? node.required_docs_in : [],
            producedDocsOut: Array.isArray(node.produced_docs_out) ? node.produced_docs_out : [],
            gateRule: node.gate_rule ?? null,
            parallelLinks: node.parallel_links ?? [],
            infographicScene: node.infographic_scene ?? { canvasHeight: 130, viewBox: '0 0 320 130', layers: [] },
          })),
        });
      }

      if (Array.isArray(mainDoc.edges)) {
        await tx.templateEdge.deleteMany({ where: { templateId } });
        await tx.templateEdge.createMany({
          data: mainDoc.edges.map((edge: any) => ({
            templateId,
            sourceNodeId: edge.from,
            targetNodeId: edge.to,
            flowType: edge.flow_type ?? 'material',
            label: edge.label ?? null,
          })),
        });
      }

      // 3. Обновляем справочник ролей и допусков (02_roles_and_instructions.yml)
      if (Array.isArray(rolesDoc.roles)) {
        await tx.templateRole.deleteMany({ where: { templateId } });
        await tx.templateRole.createMany({
          data: rolesDoc.roles.map((r: any) => ({
            templateId,
            roleCode: r.role_id,
            title: r.title,
            plannedHeadcount: Number(r.planned_headcount ?? 1),
            primaryRoomId: r.primary_room_id ?? null,
            requiredElecGroup: r.required_elec_group ?? null,
            specialPermits: Array.isArray(r.special_permits) ? r.special_permits : [],
            hourlyRate: Number(r.hourly_rate ?? 0),
            instructions: Array.isArray(r.instructions) ? r.instructions : [],
          })),
        });
      }

      // 4. Обновляем приборы ЭТЛ и наборы инструмента (03_equipment_and_tools.yml)
      if (Array.isArray(equipDoc.equipment)) {
        await tx.templateEquipment.deleteMany({ where: { templateId } });
        await tx.templateEquipment.createMany({
          data: equipDoc.equipment.map((eq: any) => ({
            templateId,
            eqCode: eq.eq_id,
            name: eq.name,
            category: eq.category ?? 'measuring',
            assignedRoleId: eq.assigned_role_id ?? null,
            qty: Number(eq.qty ?? 1),
            accuracyClass: eq.accuracy_class ?? null,
            nextCalibrationDate: eq.next_calibration_date
              ? new Date(eq.next_calibration_date)
              : null,
            notes: eq.notes ?? null,
          })),
        });
      }

      if (Array.isArray(equipDoc.tool_kits)) {


        await tx.templateToolKit.deleteMany({ where: { templateId } });
        await tx.templateToolKit.createMany({
        data: equipDoc.tool_kits.map((kit: any) => ({
        templateId,
        kitCode: kit.kit_id,
        name: kit.name,
        assignedRoleId: kit.assigned_role_id ?? null,
        qtyKits: Number(kit.qty_kits ?? 1),
        itemsSpec: Array.isArray(kit.items_spec) ? kit.items_spec : [],
        })),
        });
        }
        // 5. Обновляем типы документов и нормированные операции (05_operations_and_doc_types.yml)
        if (Array.isArray(opsDoc.document_types)) {
        await tx.templateDocumentType.deleteMany({ where: { templateId } });
        await tx.templateDocumentType.createMany({
        data: opsDoc.document_types.map((doc: any) => ({
        templateId,
        docTypeId: doc.doc_type_id,
        code: doc.code,
        name: doc.name,
        category: doc.category ?? 'incoming_engineering',
        })),
        });
        }
        // Операции могут прийти как из 05_operations_and_doc_types.yml, так и прямо из шаблона подпроцесса
        const operationsList = Array.isArray(opsDoc.operations)
        ? opsDoc.operations
        : Array.isArray(mainDoc.operations)
        ? mainDoc.operations
        : null;
        if (operationsList) {
        await tx.templateOperation.deleteMany({ where: { templateId } });
        await tx.templateOperation.createMany({
        data: operationsList.map((op: any) => ({
        templateId,
        opCode: op.op_id,
        stageId: op.stage_id,
        roleId: op.role_id ?? null,
        eqId: op.eq_id ?? null,
        kitId: op.kit_id ?? null,
        name: op.name,
        unitOfMeasure: op.unit_of_measure ?? '1 шт',
        normTimeMin: Number(op.norm_time_min ?? 0),
        requiredDocs: Array.isArray(op.required_docs) ? op.required_docs : [],
        producedDocs: Array.isArray(op.produced_docs) ? op.produced_docs : [],
        standardRef: op.standard_ref ?? null,
        })),
        });
        }
        return tpl;
        });
        return NextResponse.json(
        {
        message: 'Пакет YAML-шаблона успешно сохранён в PostgreSQL',
        templateId: savedTemplate.id,
        updatedAt: savedTemplate.updatedAt,
        },
        { status: 200 }
        );
        } catch (error: any) {
        console.error('[PUT /api/templates/[id]] Error:', error);
        return NextResponse.json(
        {
        error: 'Ошибка валидации или записи YAML-пакета в PostgreSQL',
        details: error?.message ?? String(error),
        },
        { status: 400 }
        );
        }
        }
        // ============================================================================
        // 4. DELETE /api/templates/[id] — УДАЛЕНИЕ ШАБЛОНА (КАСКАДНОЕ)
        // ============================================================================
        export async function DELETE(
        _request: NextRequest,
        context: { params: Promise<{ id: string }> }
        ) {
        try {
        const { id } = await context.params;
        await prisma.processTemplate.delete({ where: { id } });
        return NextResponse.json({ deleted: true, id }, { status: 200 });
        } catch (error) {
        return NextResponse.json(
        { error: 'Не удалось удалить шаблон' },
        { status: 500 }
        );
        }
        }
        
        // ### Как использовать API из фронтенда
        // * **Импорт всего комплекта YAML-файлов при создании шаблона элеватора:**
        //   ```typescript
        //   await fetch('/api/templates/TPL-ELEVATOR-SITE-ELEC-01', {
        //     method: 'PUT',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({
        //       techProcessYaml: mainYamlText,      // tech_process_template.yml
        //       rolesYaml: rolesYamlText,           // 02_roles_and_instructions.yml
        //       equipmentYaml: equipmentYamlText,   // 03_equipment_and_tools.yml
        //       operationsYaml: operationsYamlText, // 05_operations_and_doc_types.yml
        //     }),
        //   });
        // • Сохранение после правки SVG-сцены в CardSceneInspector.tsx: передаёте только { techProcessYaml: serializeCardsToYaml(nodes, edges, baseTemplate) } — транзакция обновит узлы, координаты и слои инфографики, не затирая справочники ролей, приборов ЭТЛ и нормативов операций.
        // • Скачивание актуального .yml файла с сервера: GET /api/templates/TPL-ELEVATOR-SITE-ELEC-01?format=yaml.