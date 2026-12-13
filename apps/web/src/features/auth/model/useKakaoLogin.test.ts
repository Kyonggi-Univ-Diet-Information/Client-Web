import { renderHook } from '@testing-library/react';

import { getLoginState } from '@/shared/lib';

import { useKakaoLogin } from './useKakaoLogin';

describe('useKakaoLogin', () => {
  const authorize = jest.fn();

  const setKakao = (isInitialized: boolean) => {
    window.Kakao = {
      isInitialized: () => isInitialized,
      Auth: { authorize },
    } as unknown as typeof window.Kakao;
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
    delete (window as Partial<Window>).Kakao;
  });

  it('SDK가 초기화돼 있으면 kakao state와 함께 인가 페이지로 보낸다', () => {
    setKakao(true);
    const onSuccess = jest.fn();
    const { result } = renderHook(() =>
      useKakaoLogin({ redirectUri: 'https://kiryong.app/auth', onSuccess }),
    );

    result.current.handleKakaoLogin();

    expect(authorize).toHaveBeenCalledTimes(1);
    const { redirectUri, state } = authorize.mock.calls[0][0];
    expect(redirectUri).toBe('https://kiryong.app/auth');
    expect(getLoginState(state)).toEqual({ provider: 'kakao' });
    expect(onSuccess).toHaveBeenCalled();
  });

  it('SDK가 초기화되지 않았으면 onError를 호출한다', () => {
    setKakao(false);
    const onError = jest.fn();
    const { result } = renderHook(() =>
      useKakaoLogin({ redirectUri: 'https://kiryong.app/auth', onError }),
    );

    result.current.handleKakaoLogin();

    expect(authorize).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledWith(
      new Error('Kakao SDK가 초기화되지 않았습니다.'),
    );
  });

  it('redirectUri가 없으면 onError를 호출한다', () => {
    setKakao(true);
    const onError = jest.fn();
    const { result } = renderHook(() =>
      useKakaoLogin({ redirectUri: '', onError }),
    );

    result.current.handleKakaoLogin();

    expect(authorize).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledWith(
      new Error('Redirect URI가 설정되지 않았습니다.'),
    );
  });

  it('인가 요청 중 에러가 나면 onError로 전달한다', () => {
    setKakao(true);
    authorize.mockImplementationOnce(() => {
      throw new Error('popup blocked');
    });
    const onError = jest.fn();
    const { result } = renderHook(() =>
      useKakaoLogin({ redirectUri: 'https://kiryong.app/auth', onError }),
    );

    result.current.handleKakaoLogin();

    expect(onError).toHaveBeenCalledWith(new Error('popup blocked'));
  });
});
