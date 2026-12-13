import { revalidateTag } from 'next/cache';

import type { FoodCourt } from '@/shared/api';
import { menuFavKeys } from '@/shared/lib';

export function revalidateMenuFavCache(
  type: FoodCourt,
  foodId: number,
): void {
  revalidateTag(menuFavKeys.status.tag(type, foodId));
  revalidateTag(menuFavKeys.all.tag());
}
