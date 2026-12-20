"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { useMaterialStyle } from "@/hooks/useMaterialStyle";
import type { ContainerFamily, MaterialId } from "@/types/materials";

/*
	Surface — декоративная "поверхность" с материалом.
	material: metal | wood | stone | glass | crystal.
	Фон/бордер/тень/текст из data-material. crystal → .surface-crystal (фасеты).
	Можно передать дополнительные props для <div>.
*/

interface SurfaceProps extends ComponentPropsWithoutRef<"div"> {
  material?: ContainerFamily;
  materialOverride?: MaterialId; // Если нужно переопределить материал, например, для конкретного экземпляра.
  children?: ReactNode;
}

export function Surface({
  material = "wood",
  materialOverride,
  className,
  children,
  ...rest
}: SurfaceProps) {
  const { materialId, style } = useMaterialStyle(material, materialOverride);

  return (
    <div data-material={materialId}>
      {children}
    </div>
  );
}

/**
 * Примеры использования:
 * 
 * <Surface material="wood" className="p-4 rounded-lg shadow-md">
 * </Surface>
 * 
 */