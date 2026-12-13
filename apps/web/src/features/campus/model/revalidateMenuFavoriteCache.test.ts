import { revalidateTag } from 'next/cache';

import { FOOD_COURT } from '@/shared/api';
import { menuFavoriteKeys } from '@/shared/lib';

import { revalidateMenuFavoriteCache } from './revalidateMenuFavoriteCache';

describe('revalidateMenuFavoriteCache', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('해당 메뉴의 찜 상태와 찜 목록 캐시를 무효화한다', () => {
    revalidateMenuFavoriteCache(FOOD_COURT.KYONGSUL, 7);

    expect(revalidateTag).toHaveBeenCalledWith(
      menuFavoriteKeys.status.tag(FOOD_COURT.KYONGSUL, 7),
    );
    expect(revalidateTag).toHaveBeenCalledWith(menuFavoriteKeys.all.tag());
    expect(revalidateTag).toHaveBeenCalledTimes(2);
  });
});
