import { logout } from './logout';

describe('logout', () => {
  const fetchMock = global.fetch as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => {});
    delete window.Bridge;
    delete window.Android;
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('로그아웃 API를 호출하고 성공을 반환한다', async () => {
    fetchMock.mockResolvedValue({ ok: true });

    const result = await logout();

    expect(fetchMock).toHaveBeenCalledWith('/api/auth/logout', {
      method: 'POST',
    });
    expect(result).toEqual({ success: true });
  });

  it('앱 안이면 네이티브 브리지에도 로그아웃을 알린다', async () => {
    fetchMock.mockResolvedValue({ ok: true });
    const bridgeLogout = jest.fn();
    window.Bridge = { logout: bridgeLogout } as unknown as typeof window.Bridge;

    await logout();

    expect(bridgeLogout).toHaveBeenCalled();
  });

  it('응답이 실패면 서버가 준 에러 메시지를 반환한다', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      json: () => Promise.resolve({ error: '세션 없음' }),
    });

    await expect(logout()).resolves.toEqual({
      success: false,
      error: '세션 없음',
    });
  });

  it('실패 응답 본문을 읽을 수 없으면 기본 메시지를 반환한다', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      json: () => Promise.reject(new Error('invalid json')),
    });

    await expect(logout()).resolves.toEqual({
      success: false,
      error: '로그아웃에 실패했습니다.',
    });
  });

  it('네트워크 에러면 에러 메시지를 반환한다', async () => {
    fetchMock.mockRejectedValue(new Error('offline'));

    await expect(logout()).resolves.toEqual({
      success: false,
      error: 'offline',
    });
  });
});
