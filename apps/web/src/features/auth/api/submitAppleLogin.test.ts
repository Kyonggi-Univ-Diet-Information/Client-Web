import { ENDPOINT, Http } from '@/shared/api';

import { submitAppleLogin } from './submitAppleLogin';

jest.mock('@/shared/api/api-handlers');

describe('submitAppleLogin', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('code만 있으면 code만 전송하고 accessToken을 반환한다', async () => {
    (Http.postDirect as jest.Mock).mockResolvedValue({ token: 'access-token' });

    const result = await submitAppleLogin('apple-code', null);

    expect(Http.postDirect).toHaveBeenCalledWith({
      request: ENDPOINT.AUTH.APPLE_LOGIN,
      data: { code: 'apple-code' },
    });
    expect(result).toEqual({ success: true, accessToken: 'access-token' });
  });

  it('state와 최초 로그인 user 정보가 있으면 함께 전송한다', async () => {
    (Http.postDirect as jest.Mock).mockResolvedValue({ token: 'access-token' });
    const user = { name: { firstName: '기룡' }, email: 'kiryong@example.com' };

    await submitAppleLogin('apple-code', 'state-value', user);

    expect(Http.postDirect).toHaveBeenCalledWith({
      request: ENDPOINT.AUTH.APPLE_LOGIN,
      data: { code: 'apple-code', state: 'state-value', user },
    });
  });

  it('응답에 토큰이 없으면 실패를 반환한다', async () => {
    (Http.postDirect as jest.Mock).mockResolvedValue({});

    const result = await submitAppleLogin('apple-code', null);

    expect(result).toEqual({
      success: false,
      error: '토큰을 받지 못했습니다.',
    });
  });

  it('API가 실패하면 로그인 실패를 반환한다', async () => {
    (Http.postDirect as jest.Mock).mockRejectedValue(new Error('network'));

    const result = await submitAppleLogin('apple-code', null);

    expect(result).toEqual({ success: false, error: '로그인에 실패했습니다.' });
    expect(console.error).toHaveBeenCalledWith(
      'Apple login error:',
      expect.any(Error),
    );
  });
});
