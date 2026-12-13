import { renderHook } from '@testing-library/react';

import { usePreventTopOverscroll } from './usePreventTopOverscroll';

const touch = (type: 'touchstart' | 'touchmove', clientY: number) => {
  const event = new Event(type, { cancelable: true });
  Object.defineProperty(event, 'touches', { value: [{ clientY }] });
  return event;
};

describe('usePreventTopOverscroll', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    container.id = 'page-container';
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  it('맨 위에서 아래로 당기면 기본 스크롤(바운스)을 막는다', () => {
    renderHook(() => usePreventTopOverscroll());
    container.scrollTop = 0;

    container.dispatchEvent(touch('touchstart', 100));
    const move = touch('touchmove', 150);
    container.dispatchEvent(move);

    expect(move.defaultPrevented).toBe(true);
  });

  it('스크롤된 상태에서 당기면 막지 않는다', () => {
    renderHook(() => usePreventTopOverscroll());
    container.scrollTop = 200;

    container.dispatchEvent(touch('touchstart', 100));
    const move = touch('touchmove', 150);
    container.dispatchEvent(move);

    expect(move.defaultPrevented).toBe(false);
  });

  it('위로 스크롤하는 동작은 막지 않는다', () => {
    renderHook(() => usePreventTopOverscroll());
    container.scrollTop = 0;

    container.dispatchEvent(touch('touchstart', 150));
    const move = touch('touchmove', 100);
    container.dispatchEvent(move);

    expect(move.defaultPrevented).toBe(false);
  });

  it('언마운트되면 리스너를 제거한다', () => {
    const { unmount } = renderHook(() => usePreventTopOverscroll());
    unmount();
    container.scrollTop = 0;

    container.dispatchEvent(touch('touchstart', 100));
    const move = touch('touchmove', 150);
    container.dispatchEvent(move);

    expect(move.defaultPrevented).toBe(false);
  });

  it('스크롤 컨테이너가 없으면 아무것도 하지 않는다', () => {
    container.remove();

    expect(() => renderHook(() => usePreventTopOverscroll())).not.toThrow();
  });
});
