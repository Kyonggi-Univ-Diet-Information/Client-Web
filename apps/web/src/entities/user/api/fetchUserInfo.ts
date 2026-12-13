import { ENDPOINT, Http } from '@/shared/api';
import { memberKeys } from '@/shared/lib';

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
