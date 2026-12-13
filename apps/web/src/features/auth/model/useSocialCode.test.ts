import { renderHook, waitFor } from '@testing-library/react';
import { mutate } from 'swr';

import { submitAppleLogin } from '@/features/auth/api/submitAppleLogin';
import { submitGoogleLogin } from '@/features/auth/api/submitGoogleLogin';
import { submitKakaoLogin } from '@/features/auth/api/submitKakaoLogin';

import { authKeys, setLoginState } from '@/shared/lib';

import { setAuthCookies } from './setAuthCookies';
import { useSocialCode } from './useSocialCode';

const mockReplace = jest.fn();
let mockSearchParams = new URLSearchParams();

jest.mock('next/navigation', () => ({
  useRouter: () => ({ replace: mockReplace }),
  useSearchParams: () => mockSearchParams,
}));
jest.mock('swr', () => ({ mutate: jest.fn() }));
jest.mock('@/features/auth/api/submitAppleLogin');
jest.mock('@/features/auth/api/submitGoogleLogin');
jest.mock('@/features/auth/api/submitKakaoLogin');
jest.mock('./setAuthCookies');

const success = { success: true, accessToken: 'access-token' };

describe('useSocialCode', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => {});
    delete window.Bridge;
    delete window.Android;
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('code가 없으면 로그인을 시도하지 않는다', () => {
    mockSearchParams = new URLSearchParams();

    const { result } = renderHook(() => useSocialCode());

    expect(submitKakaoLogin).not.toHaveBeenCalled();
    expect(submitAppleLogin).not.toHaveBeenCalled();
    expect(result.current).toEqual({ isLoading: false, error: false });
  });

  it('카카오 state면 카카오 로그인 후 쿠키 저장, 인증 상태 갱신, returnUrl로 이동한다', async () => {
    mockSearchParams = new URLSearchParams({
      code: 'kakao-code',
      state: decodeURIComponent(setLoginState('kakao', '/review')),
    });
    (submitKakaoLogin as jest.Mock).mockResolvedValue(success);

    renderHook(() => useSocialCode());

    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/review'));
    expect(submitKakaoLogin).toHaveBeenCalledWith('kakao-code');
    expect(setAuthCookies).toHaveBeenCalledWith({
      accessToken: 'access-token',
    });
    expect(mutate).toHaveBeenCalledWith(authKeys.status());
  });

  it('state가 없으면 애플 로그인으로 보고 user 정보를 함께 보낸다', async () => {
    const user = { email: 'kiryong@example.com' };
    mockSearchParams = new URLSearchParams({
      code: 'apple-code',
      user: JSON.stringify(user),
    });
    (submitAppleLogin as jest.Mock).mockResolvedValue(success);

    renderHook(() => useSocialCode());

    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/'));
    expect(submitAppleLogin).toHaveBeenCalledWith('apple-code', null, user);
  });

  it('애플 user 정보가 깨져 있으면 user 없이 로그인한다', async () => {
    mockSearchParams = new URLSearchParams({
      code: 'apple-code',
      user: '{broken',
    });
    (submitAppleLogin as jest.Mock).mockResolvedValue(success);

    renderHook(() => useSocialCode());

    await waitFor(() => expect(submitAppleLogin).toHaveBeenCalled());
    expect(submitAppleLogin).toHaveBeenCalledWith('apple-code', null, null);
  });

  it('구글 state면 구글 로그인을 한다', async () => {
    mockSearchParams = new URLSearchParams({
      code: 'google-code',
      state: decodeURIComponent(setLoginState('google')),
    });
    (submitGoogleLogin as jest.Mock).mockResolvedValue(success);

    renderHook(() => useSocialCode());

    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/'));
    expect(submitGoogleLogin).toHaveBeenCalledWith('google-code');
  });

  it('Android 웹브라우저에서 구글 콜백을 받으면 앱 딥링크로 넘기고 직접 로그인하지 않는다', async () => {
    jest
      .spyOn(window.navigator, 'userAgent', 'get')
      .mockReturnValue('Mozilla/5.0 (Linux; Android 14)');
    mockSearchParams = new URLSearchParams({
      code: 'google-code',
      state: decodeURIComponent(setLoginState('google')),
    });

    const { result } = renderHook(() => useSocialCode());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(submitGoogleLogin).not.toHaveBeenCalled();
    expect(setAuthCookies).not.toHaveBeenCalled();
  });

  it('토큰을 받지 못하면 쿠키를 저장하거나 이동하지 않는다', async () => {
    mockSearchParams = new URLSearchParams({
      code: 'kakao-code',
      state: decodeURIComponent(setLoginState('kakao')),
    });
    (submitKakaoLogin as jest.Mock).mockResolvedValue({
      success: false,
      error: '토큰을 받지 못했습니다.',
    });

    const { result } = renderHook(() => useSocialCode());

    await waitFor(() => expect(submitKakaoLogin).toHaveBeenCalled());
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(setAuthCookies).not.toHaveBeenCalled();
    expect(mockReplace).not.toHaveBeenCalled();
  });

  it('로그인 중 에러가 나면 error를 true로 바꾼다', async () => {
    mockSearchParams = new URLSearchParams({
      code: 'kakao-code',
      state: decodeURIComponent(setLoginState('kakao')),
    });
    (submitKakaoLogin as jest.Mock).mockResolvedValue(success);
    (setAuthCookies as jest.Mock).mockRejectedValue(new Error('cookie'));

    const { result } = renderHook(() => useSocialCode());

    await waitFor(() => expect(result.current.error).toBe(true));
    expect(result.current.isLoading).toBe(false);
    expect(mockReplace).not.toHaveBeenCalled();
  });
});
