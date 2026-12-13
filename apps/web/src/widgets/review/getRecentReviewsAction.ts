'use server';

import { fetchCampusMenuName } from '@/entities/campus/api/fetchCampusMenuName';
import type { RecentReviewPageResponse } from '@/entities/review/api/api.model';
import { fetchRecentReview } from '@/entities/review/api/fetchRecentReview';

export async function getRecentReviewsAction(
  pageNo: number = 0,
): Promise<RecentReviewPageResponse> {
  const rawReviews = await fetchRecentReview(pageNo);

  const reviews = await Promise.all(
    rawReviews.map(async review => {
      const menu = await fetchCampusMenuName(
        review.restaurantType,
        review.foodId,
      );
      return { ...review, menuName: menu.name };
    }),
  );

  return {
    reviews,
    last: reviews.length === 0,
    pageNo,
  };
}
