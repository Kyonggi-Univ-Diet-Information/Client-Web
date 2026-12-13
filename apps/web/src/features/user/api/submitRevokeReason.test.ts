import { ENDPOINT, Http } from '@/shared/api';

import { submitRevokeReason } from './submitRevokeReason';

jest.mock('@/shared/api/api-handlers');

describe('submitRevokeReason', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('선택한 탈퇴 사유를 인증 헤더와 함께 전송한다', async () => {
    (Http.post as jest.Mock).mockResolvedValue(undefined);

    await submitRevokeReason('NOT_USED');

    expect(Http.post).toHaveBeenCalledWith({
      request: ENDPOINT.MEMBER.MEMBER_REVOKE_REASON_SUBMIT('NOT_USED'),
      authorize: true,
    });
  });

  it('API 에러를 호출부로 그대로 전달한다', async () => {
    (Http.post as jest.Mock).mockRejectedValue(new Error('실패'));

    await expect(submitRevokeReason('NOT_USED')).rejects.toThrow('실패');
  });
});
