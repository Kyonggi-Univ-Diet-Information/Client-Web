import { ENDPOINT, type FoodCourt } from '@/shared/api';
import { Http } from '@/shared/api/api-handlers';
import { menuFavoriteKeys } from '@/shared/lib/queryKey';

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
