import { ENDPOINT, Http } from '@/shared/api';

import { submitUserRevoke } from './submitUserRevoke';

jest.mock('@/shared/api/api-handlers');

describe('submitUserRevoke', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('카카오 회원은 POST로 카카오 탈퇴 API를 호출한다', async () => {
    (Http.post as jest.Mock).mockResolvedValue(undefined);

    const result = await submitUserRevoke('KAKAO');

    expect(Http.post).toHaveBeenCalledWith({
      request: ENDPOINT.AUTH.KAKAO_REVOKE,
      authorize: true,
    });
    expect(result).toEqual({ success: true });
  });

  it('구글 회원은 DELETE로 구글 탈퇴 API를 호출한다', async () => {
    (Http.del as jest.Mock).mockResolvedValue(undefined);

    const result = await submitUserRevoke('GOOGLE');

    expect(Http.del).toHaveBeenCalledWith({
      request: ENDPOINT.AUTH.GOOGLE_REVOKE,
      authorize: true,
    });
    expect(Http.post).not.toHaveBeenCalled();
    expect(result).toEqual({ success: true });
  });

  it('애플 회원은 POST로 애플 탈퇴 API를 호출한다', async () => {
    (Http.post as jest.Mock).mockResolvedValue(undefined);

    const result = await submitUserRevoke('APPLE');

    expect(Http.post).toHaveBeenCalledWith({
      request: ENDPOINT.AUTH.APPLE_REVOKE,
      authorize: true,
    });
    expect(result).toEqual({ success: true });
  });

  it('API가 실패하면 에러 메시지를 반환한다', async () => {
    (Http.post as jest.Mock).mockRejectedValue(new Error('탈퇴 불가'));

    const result = await submitUserRevoke('KAKAO');

    expect(result).toEqual({ success: false, error: '탈퇴 불가' });
  });

  it('Error가 아닌 값이 throw되면 기본 메시지를 반환한다', async () => {
    (Http.del as jest.Mock).mockRejectedValue({ status: 500 });

    const result = await submitUserRevoke('GOOGLE');

    expect(result).toEqual({
      success: false,
      error: '회원 탈퇴 처리에 실패했습니다.',
    });
  });
});
