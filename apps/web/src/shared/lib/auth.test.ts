import { cookies } from 'next/headers';

import { AuthService } from './auth';
import { ENDPOINT } from '../api/apiEndpoints';
import { Http } from '../api/apiHandlers';
import { COOKIE_KEYS } from '../api/apiKeys';

jest.mock('next/headers', () => ({ cookies: jest.fn() }));
jest.mock('../api/apiHandlers');

describe('AuthService', () => {
  const mockToken = (value?: string) =>
    (cookies as jest.Mock).mockResolvedValue({
      get: (key: string) =>
        key === COOKIE_KEYS.ACCESS_TOKEN && value ? { value } : undefined,
    });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('isAuthenticated', () => {
    it('access token 쿠키가 있으면 true', async () => {
      mockToken('token');
      await expect(AuthService.isAuthenticated()).resolves.toBe(true);
    });

    it('access token 쿠키가 없으면 false', async () => {
      mockToken();
      await expect(AuthService.isAuthenticated()).resolves.toBe(false);
    });
  });

  describe('getUserInfo', () => {
    it('비로그인이면 API를 호출하지 않고 null을 반환한다', async () => {
      mockToken();

      await expect(AuthService.getUserInfo()).resolves.toBeNull();
      expect(Http.get).not.toHaveBeenCalled();
    });

    it('로그인 상태면 회원 정보 중 email, name만 반환한다', async () => {
      mockToken('token');
      (Http.get as jest.Mock).mockResolvedValue({
        email: 'kiryong@example.com',
        name: '기룡',
        provider: 'KAKAO',
      });

      await expect(AuthService.getUserInfo()).resolves.toEqual({
        email: 'kiryong@example.com',
        name: '기룡',
      });
      expect(Http.get).toHaveBeenCalledWith({
        request: ENDPOINT.MEMBER.MEMBER_INFO,
        authorize: true,
        cache: 'force-cache',
      });
    });
  });
});
