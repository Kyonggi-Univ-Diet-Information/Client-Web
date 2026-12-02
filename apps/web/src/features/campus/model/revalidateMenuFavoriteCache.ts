import { revalidateTag } from 'next/cache';

import type { FoodCourt } from '@/shared/api';
import { menuFavoriteKeys } from '@/shared/lib/queryKey';

export function revalidateMenuFavoriteCache(
  type: FoodCourt,
  foodId: number,
): void {
  revalidateTag(menuFavoriteKeys.status.tag(type, foodId));
  revalidateTag(menuFavoriteKeys.all.tag());
}
