import { fetchAppleLoginUrl } from '@/features/auth/api/fetchAppleLoginUrl';

import { isAndroid, setLoginState } from '@/shared/lib';

import { useKakaoLogin } from './useKakaoLogin';

interface SocialLoginParams {
  provider: 'kakao' | 'apple' | 'google';
}

export const getKakaoAuthorizeUrl = () =>
  `https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=${process.env.NEXT_PUBLIC_KAKAO_REST_API_KEY}&redirect_uri=${process.env.NEXT_PUBLIC_REDIRECT_URL}&state=${setLoginState('kakao')}`;

export const getGoogleAuthorizeUrl = () =>
  `https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}&redirect_uri=${process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URL}&response_type=code&scope=openid%20email%20profile&access_type=offline&prompt=consent&state=${setLoginState('google')}`;

export const useSocialLogin = (params: SocialLoginParams) => {
  const { provider } = params;

  const handleAppleLogin = async () => {
    const { url } = await fetchAppleLoginUrl();
    return (window.location.href = url);
  };

  const handleKakaoLogin = () => {
    if (isAndroid()) {
      handleKakaoLoginAndroid();
    } else {
      handleKakaoLoginIos();
    }
  };

  const { handleKakaoLogin: handleKakaoLoginIos } = useKakaoLogin({
    onSuccess: () => {},
    onError: loginError => {
      console.error(`로그인 실패 ${loginError.message}`);
    },
  });

  const handleKakaoLoginAndroid = () => {
    window.location.href = getKakaoAuthorizeUrl();
  };

  const handleGoogleLogin = async () => {
    window.location.href = getGoogleAuthorizeUrl();
  };

  const login = async () => {
    if (provider === 'kakao') {
      return handleKakaoLogin();
    }
    if (provider === 'apple') {
      return handleAppleLogin();
    }
    if (provider === 'google') {
      return handleGoogleLogin();
    }
  };

  return { login };
};
