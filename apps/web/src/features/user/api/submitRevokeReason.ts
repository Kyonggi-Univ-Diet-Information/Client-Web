import { ENDPOINT } from '@/shared/api';
import { Http } from '@/shared/api/api-handlers';

export const submitRevokeReason = async (
  reasonType: string,
): Promise<void> => {
  await Http.post({
    request: ENDPOINT.MEMBER.MEMBER_REVOKE_REASON_SUBMIT(reasonType),
    authorize: true,
  });
};
