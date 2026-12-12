"use client";

/*
  HeaderEmojiButton — круглая кнопка с эмодзи (флаг языка) для шапки.
  Визуал — .app-header-icon + .app-header-flag.
*/

interface HeaderEmojiButtonProps {
  emoji: string;
  label: string; // a11y + title
  onClick?: () => void;
}

export function HeaderEmojiButton({ emoji, label, onClick }: HeaderEmojiButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="app-header-icon"
    >
      <span className="app-header-flag" aria-hidden="true">{emoji}</span>
    </button>
  );
}