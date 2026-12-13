import { ENDPOINT, Http } from '@/shared/api';

export type UserProvider = 'KAKAO' | 'GOOGLE' | 'APPLE';

export const fetchUserProvider = async (): Promise<UserProvider> => {
  const data = await Http.get<UserProvider>({
    request: ENDPOINT.MEMBER.MEMBER_PROVIDER,
    authorize: true,
  });
  return data;
};
