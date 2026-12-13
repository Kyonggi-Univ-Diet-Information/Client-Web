import { renderHook } from '@testing-library/react';

import { useImpression } from './useImpression';

describe('useImpression', () => {
  let observerCallback: IntersectionObserverCallback;
  const observe = jest.fn();
  const disconnect = jest.fn();
  const OriginalObserver = global.IntersectionObserver;

  const intersect = (isIntersecting: boolean) =>
    observerCallback(
      [{ isIntersecting } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );

  beforeEach(() => {
    jest.clearAllMocks();
    global.IntersectionObserver = jest.fn(cb => {
      observerCallback = cb;
      return { observe, disconnect };
    }) as unknown as typeof IntersectionObserver;
  });

  afterEach(() => {
    global.IntersectionObserver = OriginalObserver;
  });

  const ref = { current: document.createElement('div') };

  it('요소가 보이면 콜백을 한 번만 호출하고 관찰을 끊는다', () => {
    const onImpression = jest.fn();
    renderHook(() => useImpression(ref, onImpression));

    expect(observe).toHaveBeenCalledWith(ref.current);

    intersect(false);
    expect(onImpression).not.toHaveBeenCalled();

    intersect(true);
    intersect(true);
    expect(onImpression).toHaveBeenCalledTimes(1);
    expect(disconnect).toHaveBeenCalled();
  });

  it('threshold 옵션을 IntersectionObserver에 전달한다', () => {
    renderHook(() => useImpression(ref, jest.fn(), { threshold: 0.8 }));

    expect(global.IntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      { threshold: 0.8 },
    );
  });

  it('enabled가 false면 관찰하지 않는다', () => {
    renderHook(() => useImpression(ref, jest.fn(), { enabled: false }));

    expect(global.IntersectionObserver).not.toHaveBeenCalled();
  });

  it('ref가 비어 있으면 관찰하지 않는다', () => {
    renderHook(() => useImpression({ current: null }, jest.fn()));

    expect(global.IntersectionObserver).not.toHaveBeenCalled();
  });

  it('언마운트되면 관찰을 끊는다', () => {
    const { unmount } = renderHook(() => useImpression(ref, jest.fn()));

    unmount();

    expect(disconnect).toHaveBeenCalled();
  });
});
