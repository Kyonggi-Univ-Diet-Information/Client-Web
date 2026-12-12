import type { RecentReview } from '@/entities/review/api/api.type';

import { ENDPOINT } from '@/shared/api';
import type { BasePagedResponse } from '@/shared/api/api-base-types';
import { Http } from '@/shared/api/api-handlers';

export const userReviewsFetcher = (): Promise<BasePagedResponse<RecentReview[]>> =>
  Http.get<BasePagedResponse<RecentReview[]>>({
    request: ENDPOINT.MEMBER.MEMBER_REVIEW,
    params: { page: 0 },
    authorize: true,
  });

export const userFavReviewsFetcher = (): Promise<BasePagedResponse<RecentReview[]>> =>
  Http.get<BasePagedResponse<RecentReview[]>>({
    request: ENDPOINT.MEMBER.MEMBER_FAV_REVIEW,
    params: { page: 0 },
    authorize: true,
  });
