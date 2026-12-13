import { ENDPOINT, type FoodCourt, Http } from '@/shared/api';
import { menuFavKeys } from '@/shared/lib';

export const fetchMenuFavStatus = async (
  type: FoodCourt,
  foodId: number,
): Promise<boolean> => {
  const response = await Http.get<{ favorited: boolean }>({
    request: ENDPOINT.MENU_FAVORITE.STATUS(type, foodId),
    authorize: true,
    next: { tags: [menuFavKeys.status.tag(type, foodId)] },
  });
  return response.favorited;
};
