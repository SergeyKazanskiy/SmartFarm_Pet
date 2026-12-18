'use client';

import { create } from 'zustand';

/**
 * useCarouselStore — Zustand store для карусели изображений.
 */

export const SLIDE_COUNT = 3;

interface CarouselState {
  index: number;
  next: () => void;
  manualNext: () => void;
  manualPrev: () => void;
  manualSet: (i: number) => void;
}

export const useCarouselStore = create<CarouselState>((set) => ({
  index: 0,

  next: () => set((s) => ({ index: (s.index + 1) % SLIDE_COUNT })),

  manualNext: () =>
    set((s) => ({ index: (s.index + 1) % SLIDE_COUNT })),

  manualPrev: () =>
    set((s) => ({ index: (s.index - 1 + SLIDE_COUNT) % SLIDE_COUNT })),

  manualSet: (i) =>
    set(() => ({
      index: ((i % SLIDE_COUNT) + SLIDE_COUNT) % SLIDE_COUNT,
    })),
}));