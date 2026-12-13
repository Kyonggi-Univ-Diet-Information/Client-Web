import { AuthService } from '@/shared/lib';

import { getIsAuthenticatedAction } from './getIsAuthenticatedAction';

jest.mock('@/shared/lib/auth', () => ({
  AuthService: { isAuthenticated: jest.fn() },
}));

describe('getIsAuthenticatedAction', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('로그인 상태를 그대로 반환한다', async () => {
    (AuthService.isAuthenticated as jest.Mock).mockResolvedValue(true);

    await expect(getIsAuthenticatedAction()).resolves.toEqual({
      isAuthenticated: true,
    });
  });

  it('확인 중 에러가 나면 비로그인으로 본다', async () => {
    (AuthService.isAuthenticated as jest.Mock).mockRejectedValue(
      new Error('cookie error'),
    );

    await expect(getIsAuthenticatedAction()).resolves.toEqual({
      isAuthenticated: false,
    });
  });
});
