import { setAuthCookies } from './setAuthCookies';

describe('setAuthCookies', () => {
  const fetchMock = global.fetch as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('accessToken을 로그인 API로 전송한다', async () => {
    fetchMock.mockResolvedValue({ ok: true });

    await setAuthCookies({ accessToken: 'token' });

    expect(fetchMock).toHaveBeenCalledWith('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accessToken: 'token' }),
    });
  });

  it('응답이 실패면 에러를 던진다', async () => {
    fetchMock.mockResolvedValue({ ok: false });

    await expect(setAuthCookies({ accessToken: 'token' })).rejects.toThrow(
      '쿠키 저장에 실패했습니다.',
    );
  });
});
