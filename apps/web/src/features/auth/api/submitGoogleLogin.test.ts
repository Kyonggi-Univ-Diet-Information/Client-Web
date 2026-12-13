import { ENDPOINT, Http } from '@/shared/api';

import { submitGoogleLogin } from './submitGoogleLogin';

jest.mock('@/shared/api/api-handlers');

describe('submitGoogleLogin', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('응답에 토큰이 있으면 accessToken을 반환한다', async () => {
    (Http.post as jest.Mock).mockResolvedValue({ token: 'access-token' });

    const result = await submitGoogleLogin('google-code');

    expect(Http.post).toHaveBeenCalledWith({
      request: ENDPOINT.AUTH.GOOGLE_LOGIN,
      data: { code: 'google-code' },
    });
    expect(result).toEqual({ success: true, accessToken: 'access-token' });
  });

  it('응답에 토큰이 없으면 실패를 반환한다', async () => {
    (Http.post as jest.Mock).mockResolvedValue({});

    const result = await submitGoogleLogin('google-code');

    expect(result).toEqual({
      success: false,
      error: '토큰을 받지 못했습니다.',
    });
  });

  it('API가 실패하면 로그인 실패를 반환한다', async () => {
    (Http.post as jest.Mock).mockRejectedValue(new Error('network'));

    const result = await submitGoogleLogin('google-code');

    expect(result).toEqual({ success: false, error: '로그인에 실패했습니다.' });
    expect(console.error).toHaveBeenCalledWith(
      'Google login error:',
      expect.any(Error),
    );
  });
});
