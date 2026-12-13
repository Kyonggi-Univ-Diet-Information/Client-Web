import { ENDPOINT, type FoodCourt, Http } from '@/shared/api';
import { menuFavoriteKeys } from '@/shared/lib';

export const fetchMenuFavoriteStatus = async (
  type: FoodCourt,
  foodId: number,
): Promise<boolean> => {
  const response = await Http.get<{ favorited: boolean }>({
    request: ENDPOINT.MENU_FAVORITE.STATUS(type, foodId),
    authorize: true,
    next: { tags: [menuFavoriteKeys.status.tag(type, foodId)] },
  });
  return response.favorited;
};
