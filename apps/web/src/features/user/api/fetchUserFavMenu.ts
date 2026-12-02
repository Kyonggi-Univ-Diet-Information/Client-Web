import type { SubRestaurant } from '@/shared/constants/campus/restaurant';

import { ENDPOINT, type FoodCourt } from '@/shared/api';
import type { BasePagedResponse } from '@/shared/api/api-base-types';
import { Http } from '@/shared/api/api-handlers';
import { menuFavoriteKeys } from '@/shared/lib/queryKey';

export type FavMenuFood = {
  foodId: number;
  restaurantType: FoodCourt;
  subRestaurant: SubRestaurant | null;
  name: string;
  price: number;
};

export const fetchUserFavMenu = async (
  page: number,
): Promise<BasePagedResponse<FavMenuFood[]>> => {
  return Http.get<BasePagedResponse<FavMenuFood[]>>({
    request: ENDPOINT.MENU_FAVORITE.LIST,
    params: { page },
    authorize: true,
    cache: 'force-cache',
    next: {
      tags: [menuFavoriteKeys.list.tag(page)],
      revalidate: 60 * 5,
    },
  });
};
