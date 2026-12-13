import { act, renderHook } from '@testing-library/react';

import { useKakaoSDK } from './useKakaoSDK';

const SDK_SRC = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.7/kakao.min.js';

describe('useKakaoSDK', () => {
  const init = jest.fn();
  const originalEnv = process.env;

  const makeKakao = (isInitialized: boolean) =>
    ({
      init,
      isInitialized: () => isInitialized,
    }) as unknown as typeof window.Kakao;

  const getScript = () =>
    document.head.querySelector<HTMLScriptElement>(`script[src="${SDK_SRC}"]`);

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => {});
    process.env = {
      ...originalEnv,
      NEXT_PUBLIC_KAKAO_JAVASCRIPT_KEY: 'js-key',
    };
  });

  afterEach(() => {
    jest.restoreAllMocks();
    process.env = originalEnv;
    delete (window as Partial<Window>).Kakao;
    getScript()?.remove();
  });

  it('SDK가 이미 있으면 스크립트를 추가하지 않고 초기화만 한다', () => {
    window.Kakao = makeKakao(false);

    const { result } = renderHook(() => useKakaoSDK());

    expect(init).toHaveBeenCalledWith('js-key');
    expect(getScript()).toBeNull();
    expect(result.current).toEqual({ isLoaded: true, isLoading: false });
  });

  it('이미 초기화된 SDK는 다시 초기화하지 않는다', () => {
    window.Kakao = makeKakao(true);

    renderHook(() => useKakaoSDK());

    expect(init).not.toHaveBeenCalled();
  });

  it('SDK가 없으면 무결성 검사를 거는 스크립트를 추가하고, 로드되면 초기화한다', () => {
    const { result } = renderHook(() => useKakaoSDK());

    const script = getScript();
    expect(script).not.toBeNull();
    expect(script?.integrity).toMatch(/^sha384-/);
    expect(script?.crossOrigin).toBe('anonymous');
    expect(result.current).toEqual({ isLoaded: false, isLoading: true });

    window.Kakao = makeKakao(false);
    act(() => {
      script?.onload?.(new Event('load'));
    });

    expect(init).toHaveBeenCalledWith('js-key');
    expect(result.current).toEqual({ isLoaded: true, isLoading: false });
  });

  it('스크립트는 로드됐지만 window.Kakao가 없으면 로드 실패로 본다', () => {
    const { result } = renderHook(() => useKakaoSDK());

    act(() => {
      getScript()?.onload?.(new Event('load'));
    });

    expect(result.current).toEqual({ isLoaded: false, isLoading: false });
  });

  it('스크립트 로드에 실패하면 로딩을 끝내고 isLoaded는 false로 둔다', () => {
    const { result } = renderHook(() => useKakaoSDK());

    act(() => {
      getScript()?.onerror?.(new Event('error'));
    });

    expect(result.current).toEqual({ isLoaded: false, isLoading: false });
  });

  it('언마운트되면 추가한 스크립트를 제거한다', () => {
    const { unmount } = renderHook(() => useKakaoSDK());
    expect(getScript()).not.toBeNull();

    unmount();

    expect(getScript()).toBeNull();
  });
});
