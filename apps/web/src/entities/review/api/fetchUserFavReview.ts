import type { RecentReview } from '@/entities/review/api/api.type';

import { ENDPOINT, Http } from '@/shared/api';
import type { BasePagedResponse } from '@/shared/api';
import { memberKeys } from '@/shared/lib';

export const fetchUserFavReview = async (
  page: number,
): Promise<BasePagedResponse<RecentReview[]>> => {
  const data = await Http.get<BasePagedResponse<RecentReview[]>>({
    request: ENDPOINT.MEMBER.MEMBER_FAV_REVIEW,
    params: {
      page,
    },
    authorize: true,
    next: {
      tags: [memberKeys.favReviews.tag(page)],
      revalidate: 60 * 5,
    },
  });
  return data;
};
