import { ENDPOINT } from '@/shared/api';
import { Http } from '@/shared/api/api-handlers';
import { memberKeys } from '@/shared/lib/queryKey';

interface UserInfoResponse {
  email: string;
  name: string;
  createdAt: string;
}

export const fetchUserInfo = async (): Promise<UserInfoResponse> => {
  const data = await Http.get<UserInfoResponse>({
    request: ENDPOINT.MEMBER.MEMBER_INFO,
    authorize: true,
    next: {
      tags: [memberKeys.info.tag()],
      revalidate: 60 * 5,
    },
  });
  return data;
};
