import { revalidateMenuFavoriteCache } from '@/features/campus/model/revalidateMenuFavoriteCache';

import { ENDPOINT, FOOD_COURT, Http } from '@/shared/api';

import { toggleMenuFavorite } from './toggleMenuFavorite';

jest.mock('@/shared/api/api-handlers');
jest.mock('@/features/campus/model/revalidateMenuFavoriteCache');

describe('toggleMenuFavorite', () => {
  const type = FOOD_COURT.KYONGSUL;
  const foodId = 42;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('찜 토글 API를 인증 헤더와 함께 호출하고 캐시를 revalidate한다', async () => {
    (Http.post as jest.Mock).mockResolvedValue(undefined);

    const result = await toggleMenuFavorite(type, foodId);

    expect(Http.post).toHaveBeenCalledWith({
      request: ENDPOINT.MENU_FAVORITE.TOGGLE(type, foodId),
      authorize: true,
    });
    expect(revalidateMenuFavoriteCache).toHaveBeenCalledWith(type, foodId);
    expect(result).toEqual({ success: true });
  });

  it('API가 실패하면 에러 메시지를 반환하고 revalidate하지 않는다', async () => {
    (Http.post as jest.Mock).mockRejectedValue(new Error('서버 오류'));

    const result = await toggleMenuFavorite(type, foodId);

    expect(revalidateMenuFavoriteCache).not.toHaveBeenCalled();
    expect(result).toEqual({ success: false, error: '서버 오류' });
  });

  it('Error가 아닌 값이 throw되면 기본 메시지를 반환한다', async () => {
    (Http.post as jest.Mock).mockRejectedValue({ status: 500 });

    const result = await toggleMenuFavorite(type, foodId);

    expect(result).toEqual({ success: false, error: '찜 처리에 실패했습니다' });
  });
});
