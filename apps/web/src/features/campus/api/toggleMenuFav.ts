'use server';

import { revalidateMenuFavCache } from '@/features/campus/model/revalidateMenuFavCache';

import { ENDPOINT, type FoodCourt, Http } from '@/shared/api';
import { runServerAction, type ServerActionResult } from '@/shared/lib';

export const toggleMenuFav = async (
  type: FoodCourt,
  foodId: number,
): Promise<ServerActionResult> =>
  runServerAction(async () => {
    await Http.post({
      request: ENDPOINT.MENU_FAVORITE.TOGGLE(type, foodId),
      authorize: true,
    });
    revalidateMenuFavCache(type, foodId);
  }, '찜 처리에 실패했습니다');
