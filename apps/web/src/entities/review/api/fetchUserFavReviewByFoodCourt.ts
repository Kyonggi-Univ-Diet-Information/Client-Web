'use server';

import type { FetchReviewLikedRes } from '@/entities/review/api/api.type';

import { ENDPOINT, type FoodCourt, Http } from '@/shared/api';
import { reviewKeys } from '@/shared/lib';

export const fetchUserFavReviewByFoodCourt = async (
  type: FoodCourt,
): Promise<FetchReviewLikedRes[]> => {
  const data = await Http.get<FetchReviewLikedRes[]>({
    request: ENDPOINT.MEMBER.MEMBER_REVIEW_LIKED(type),
    authorize: true,
    cache: 'force-cache',
    next: {
      tags: [reviewKeys.faved.tag(type)],
    },
  });

  return data;
};
