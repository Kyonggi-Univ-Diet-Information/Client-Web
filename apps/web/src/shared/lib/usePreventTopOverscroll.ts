'use client';

import { useEffect } from 'react';

const SCROLL_CONTAINER_ID = 'page-container';

export function usePreventTopOverscroll() {
  useEffect(() => {
    const container = document.getElementById(SCROLL_CONTAINER_ID);
    if (!container) return;

    let startY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const isPullingDown = e.touches[0].clientY > startY;
      if (isPullingDown && container.scrollTop <= 0 && e.cancelable) {
        e.preventDefault();
      }
    };

    container.addEventListener('touchstart', handleTouchStart, {
      passive: true,
    });
    container.addEventListener('touchmove', handleTouchMove, {
      passive: false,
    });

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);
}
