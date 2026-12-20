'use client';

import { useEffect, useRef, useCallback, useState } from 'react';

/**
 * useSectionSnap — React hook для плавного скролла к секциям внутри контейнера.
 */

const SCROLL_STOP_DELAY_MS = 100;
const SNAP_LOCK_BUFFER_MS = 100;
const DEFAULT_DURATION_MS = 800;   // было 2000 — быстрее и отзывчивее
const DEFAULT_EASE_POWER = 2;

function easeInOut(t: number, power: number): number {
  return t < 0.5
    ? Math.pow(2 * t, power) / 2
    : 1 - Math.pow(2 * (1 - t), power) / 2;
}

function animateScroll(
  container: HTMLElement,
  targetScrollTop: number,
  duration: number,
  easePower: number,
  onComplete: () => void
) {
  const startScrollTop = container.scrollTop;
  const distance = targetScrollTop - startScrollTop;
  const startTime = performance.now();

  function step(now: number) {
    const elapsed = now - startTime;
    const t = Math.min(elapsed / duration, 1);
    const eased = easeInOut(t, easePower);

    container.scrollTop = startScrollTop + distance * eased;

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      container.scrollTop = targetScrollTop;
      onComplete();
    }
  }

  requestAnimationFrame(step);
}

interface UseSectionSnapOptions {
  enabled?: boolean;
  duration?: number;
  easePower?: number;
}

export function useSectionSnap(
  containerRef: React.RefObject<HTMLElement | null>,
  {
    enabled = true,
    duration = DEFAULT_DURATION_MS,
    easePower = DEFAULT_EASE_POWER,
  }: UseSectionSnapOptions = {}
): boolean {                                    // ← возвращаем boolean
  const [isSnappingState, setIsSnappingState] = useState(false);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isSnapping = useRef(false);
  const lastScrollTop = useRef(0);
  const scrollDirection = useRef<'down' | 'up'>('down');

  const snapToSection = useCallback(() => {
    const container = containerRef.current;
    if (!container || isSnapping.current) return;

    const sections = Array.from(
      container.querySelectorAll<HTMLElement>('[data-section]')
    );
    if (sections.length === 0) return;

    const viewportTop = container.scrollTop;
    const viewportBottom = viewportTop + container.clientHeight;
    const viewportHeight = container.clientHeight;
    const direction = scrollDirection.current;

    let dominantSection: HTMLElement | null = null;
    let maxVisible = 0;

    sections.forEach((section) => {
      const sTop = section.offsetTop;
      const sBottom = sTop + section.offsetHeight;
      const visibleTop = Math.max(sTop, viewportTop);
      const visibleBottom = Math.min(sBottom, viewportBottom);
      const visible = Math.max(0, visibleBottom - visibleTop);
      if (visible > maxVisible) {
        maxVisible = visible;
        dominantSection = section;
      }
    });

    if (!dominantSection) return;

    const domEl = dominantSection as HTMLElement;
    const sTop = domEl.offsetTop;
    const sBottom = sTop + domEl.offsetHeight;
    const sectionHeight = domEl.offsetHeight;

    const bottomEdgeGone = sBottom < viewportBottom;
    const topEdgeGone = sTop > viewportTop;

    let targetScrollTop: number | null = null;

    if (direction === 'down') {
      if (bottomEdgeGone) {
        const currentIndex = sections.indexOf(dominantSection);
        const nextSection = sections[currentIndex + 1] as HTMLElement | undefined;
        if (nextSection) {
          targetScrollTop = nextSection.offsetTop;
        } else {
          //targetScrollTop = sBottom - viewportHeight;
          targetScrollTop = container.scrollHeight - viewportHeight;
        }
      } else {
        if (sectionHeight <= viewportHeight) {
          targetScrollTop = sTop;
        } else {
          return;
        }
      }
    } else {
      if (topEdgeGone) {
        const currentIndex = sections.indexOf(dominantSection);
        const prevSection = sections[currentIndex - 1] as HTMLElement | undefined;
        if (prevSection) {
          const prevTop = prevSection.offsetTop;
          const prevHeight = prevSection.offsetHeight;
          targetScrollTop = prevHeight <= viewportHeight
            ? prevTop
            : prevTop + prevHeight - viewportHeight;
        } else {
          targetScrollTop = 0;
        }
      } else {
        if (sectionHeight <= viewportHeight) {
          targetScrollTop = sTop;
        } else {
          return;
        }
      }
    }

    if (targetScrollTop === null) return;

    isSnapping.current = true;
    setIsSnappingState(true);
    animateScroll(container, targetScrollTop, duration, easePower, () => {
      setTimeout(() => {
        isSnapping.current = false;
        setIsSnappingState(false);
      }, SNAP_LOCK_BUFFER_MS);
    });
  }, [containerRef, duration, easePower]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !enabled) return;

    lastScrollTop.current = container.scrollTop;

    const handleScroll = () => {
      if (isSnapping.current) return;

      const currentScrollTop = container.scrollTop;
      if (currentScrollTop > lastScrollTop.current) {
        scrollDirection.current = 'down';
      } else if (currentScrollTop < lastScrollTop.current) {
        scrollDirection.current = 'up';
      }
      lastScrollTop.current = currentScrollTop;

      if (scrollTimer.current) clearTimeout(scrollTimer.current);
      scrollTimer.current = setTimeout(snapToSection, SCROLL_STOP_DELAY_MS);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', handleScroll);
      if (scrollTimer.current) clearTimeout(scrollTimer.current);
    };
  }, [containerRef, snapToSection, enabled]);
  
  return isSnappingState;                       
}