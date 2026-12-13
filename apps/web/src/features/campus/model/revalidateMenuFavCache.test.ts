import { revalidateTag } from 'next/cache';

import { FOOD_COURT } from '@/shared/api';
import { menuFavKeys } from '@/shared/lib';

import { revalidateMenuFavCache } from './revalidateMenuFavCache';

describe('revalidateMenuFavCache', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('해당 메뉴의 찜 상태와 찜 목록 캐시를 무효화한다', () => {
    revalidateMenuFavCache(FOOD_COURT.KYONGSUL, 7);

    expect(revalidateTag).toHaveBeenCalledWith(
      menuFavKeys.status.tag(FOOD_COURT.KYONGSUL, 7),
    );
    expect(revalidateTag).toHaveBeenCalledWith(menuFavKeys.all.tag());
    expect(revalidateTag).toHaveBeenCalledTimes(2);
  });
});
