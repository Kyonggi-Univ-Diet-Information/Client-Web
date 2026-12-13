import { ENDPOINT, type FoodCourt, Http } from '@/shared/api';
import type { BasePagedResponse } from '@/shared/api';
import type { SubRestaurant } from '@/shared/constants';
import { menuFavKeys } from '@/shared/lib';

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
      tags: [menuFavKeys.list.tag(page)],
      revalidate: 60 * 5,
    },
  });
};
