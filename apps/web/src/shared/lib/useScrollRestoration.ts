'use client';

import { useCallback, useEffect } from 'react';

const SCROLL_CONTAINER_ID = 'page-container';

export function useScrollRestoration(key: string) {
  const storageKey = `scroll:${key}`;

  useEffect(() => {
    const saved = sessionStorage.getItem(storageKey);
    if (saved == null) return;

    const container = document.getElementById(SCROLL_CONTAINER_ID);
    if (container) {
      container.scrollTop = +saved;
      sessionStorage.removeItem(storageKey);
    }
  }, [storageKey]);

  return useCallback(() => {
    const container = document.getElementById(SCROLL_CONTAINER_ID);
    if (container) {
      sessionStorage.setItem(storageKey, String(container.scrollTop));
    }
  }, [storageKey]);
}
