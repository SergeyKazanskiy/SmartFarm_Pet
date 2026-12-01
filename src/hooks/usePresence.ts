// src/hooks/usePresence.ts
"use client";

import { useEffect, useState } from "react";

/*
  usePresence — держит элемент в DOM после close, чтобы проиграла exit-анимация.
  - mounted: рендерить ли DOM-узел
  - visible: навешивать ли «открытый» класс (флипается на следующем кадре после монтирования)
*/

export function usePresence(open: boolean, exitMs = 300) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(open);

  useEffect(() => {
    if (open) {
      setMounted(true);
      // rAF гарантирует, что первый рендер был с opacity-0, потом флип → transition работает
      const r = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(r);
    }
    setVisible(false);
    const t = setTimeout(() => setMounted(false), exitMs);
    return () => clearTimeout(t);
  }, [open, exitMs]);

  return { mounted, visible };
}