// Типы для текстовых частей и параграфов в разделе текстов
export type TextPart =
  | { type: "text"; value: string }
  | { type: "modal"; label: string; key: string };

// Тип Paragraph может быть либо простой строкой, либо массивом частей RichText
export type Paragraph = string | TextPart[];

// Тип для элемента ссылки на модальное окно в секции
export type SectionLinkItem = {
    label: string;
    modal: string;
};