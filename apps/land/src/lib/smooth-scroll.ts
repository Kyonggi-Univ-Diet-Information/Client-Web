import Lenis from 'lenis';
import { onCleanup, onMount } from 'solid-js';

/**
 * 페이지 전체에 Lenis 스크롤 스무딩을 적용해요.
 * 같은 페이지 해시 링크(#about 등)도 Lenis로 부드럽게 이동하고,
 * 섹션의 scroll-margin-top을 반영해 고정 헤더에 가려지지 않아요.
 * '동작 줄이기' 설정을 켠 사용자에게는 적용하지 않아요.
 */
export function useSmoothScroll() {
  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ autoRaf: true });

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;

      const anchor = (event.target as Element | null)?.closest?.('a');
      if (!anchor?.href) return;

      const url = new URL(anchor.href);
      if (
        !url.hash ||
        url.origin !== location.origin ||
        url.pathname !== location.pathname
      )
        return;

      const target =
        url.hash === '#top'
          ? 0
          : document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (target === null) return;

      event.preventDefault();
      event.stopPropagation();
      lenis.scrollTo(target);
      history.pushState(history.state, '', url.hash);
    };

    document.addEventListener('click', onClick, true);

    onCleanup(() => {
      document.removeEventListener('click', onClick, true);
      lenis.destroy();
    });
  });
}
