import type { FetchReviewCountResponse } from '@/entities/review/api/api.model';

import { ENDPOINT, type FoodCourt, Http } from '@/shared/api';
import { reviewKeys } from '@/shared/lib';

export const fetchReviewCount = async (
  type: FoodCourt,
  foodId: number,
): Promise<FetchReviewCountResponse> => {
  const data = await Http.getDirect<FetchReviewCountResponse>({
    request: ENDPOINT.REVIEW_R.COUNT(type, foodId),
    cache: 'force-cache',
    next: {
      tags: [reviewKeys.count.tag(type, foodId)],
      revalidate: 60 * 5,
    },
  });

  return data;
};
