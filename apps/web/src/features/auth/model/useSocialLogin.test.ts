import { renderHook } from '@testing-library/react';

import { fetchAppleLoginUrl } from '@/features/auth/api/fetchAppleLoginUrl';

import { getLoginState } from '@/shared/lib';

import { useKakaoLogin } from './useKakaoLogin';
import {
  getGoogleAuthorizeUrl,
  getKakaoAuthorizeUrl,
  useSocialLogin,
} from './useSocialLogin';

jest.mock('@/features/auth/api/fetchAppleLoginUrl');
jest.mock('./useKakaoLogin');

const originalEnv = process.env;

beforeEach(() => {
  process.env = {
    ...originalEnv,
    NEXT_PUBLIC_KAKAO_REST_API_KEY: 'kakao-key',
    NEXT_PUBLIC_REDIRECT_URL: 'https://kiryong.app/auth',
    NEXT_PUBLIC_GOOGLE_CLIENT_ID: 'google-id',
    NEXT_PUBLIC_GOOGLE_REDIRECT_URL: 'https://kiryong.app/auth/google',
  };
});

afterEach(() => {
  process.env = originalEnv;
});

describe('getKakaoAuthorizeUrl', () => {
  it('REST 키, redirect URI, kakao state로 인가 URL을 만든다', () => {
    const url = new URL(getKakaoAuthorizeUrl());

    expect(url.origin + url.pathname).toBe(
      'https://kauth.kakao.com/oauth/authorize',
    );
    expect(url.searchParams.get('response_type')).toBe('code');
    expect(url.searchParams.get('client_id')).toBe('kakao-key');
    expect(url.searchParams.get('redirect_uri')).toBe(
      'https://kiryong.app/auth',
    );
    expect(getLoginState(url.searchParams.get('state'))).toEqual({
      provider: 'kakao',
    });
  });
});

describe('getGoogleAuthorizeUrl', () => {
  it('클라이언트 ID, redirect URI, google state로 인가 URL을 만든다', () => {
    const url = new URL(getGoogleAuthorizeUrl());

    expect(url.origin + url.pathname).toBe(
      'https://accounts.google.com/o/oauth2/v2/auth',
    );
    expect(url.searchParams.get('client_id')).toBe('google-id');
    expect(url.searchParams.get('redirect_uri')).toBe(
      'https://kiryong.app/auth/google',
    );
    expect(url.searchParams.get('scope')).toBe('openid email profile');
    expect(url.searchParams.get('access_type')).toBe('offline');
    expect(getLoginState(url.searchParams.get('state'))).toEqual({
      provider: 'google',
    });
  });
});

// jsdom은 window.location 교체·페이지 이동을 지원하지 않아서, 이동 URL은 위 함수로 검증하고
// 여기서는 provider별로 어떤 경로를 타는지만 확인해요
describe('useSocialLogin', () => {
  const handleKakaoLoginIos = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => {});
    (useKakaoLogin as jest.Mock).mockReturnValue({
      handleKakaoLogin: handleKakaoLoginIos,
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  const setUserAgent = (ua: string) =>
    jest.spyOn(window.navigator, 'userAgent', 'get').mockReturnValue(ua);

  it('iOS·웹에서 카카오 로그인은 Kakao SDK 인가를 쓴다', async () => {
    setUserAgent('Mozilla/5.0 (iPhone)');
    const { result } = renderHook(() => useSocialLogin({ provider: 'kakao' }));

    await result.current.login();

    expect(handleKakaoLoginIos).toHaveBeenCalled();
  });

  it('Android에서 카카오 로그인은 SDK 대신 REST 인가 URL로 이동한다', async () => {
    setUserAgent('Mozilla/5.0 (Linux; Android 14)');
    const { result } = renderHook(() => useSocialLogin({ provider: 'kakao' }));

    await result.current.login();

    expect(handleKakaoLoginIos).not.toHaveBeenCalled();
  });

  it('애플 로그인은 서버에서 로그인 URL을 받아 온다', async () => {
    (fetchAppleLoginUrl as jest.Mock).mockResolvedValue({
      url: 'https://appleid.apple.com/auth',
    });
    const { result } = renderHook(() => useSocialLogin({ provider: 'apple' }));

    await result.current.login();

    expect(fetchAppleLoginUrl).toHaveBeenCalled();
    expect(handleKakaoLoginIos).not.toHaveBeenCalled();
  });
});
