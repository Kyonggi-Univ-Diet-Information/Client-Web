import type { ReviewSort } from '@/entities/review/api/api.type';

import { type FoodCourt } from '@/shared/api';

import { getReviewsAction, ReviewWithMetadata } from './getReviewsAction';

/** SWR infinite 사용 시 키는 reviewKeys.paged(type, foodId, pageIndex, sort, hasImage) */
export const reviewsFetcher = async ([, type, foodId, page, sort, hasImage]: [
  string,
  FoodCourt,
  number,
  number,
  ReviewSort | undefined,
  boolean | undefined,
]) => {
  return await getReviewsAction(type, foodId, page, sort, hasImage);
};

export interface PagedReviewResponse {
  bestReviews: ReviewWithMetadata[];
  content: ReviewWithMetadata[];
  totalPages: number;
  last: boolean;
  pageNo: number;
  isAuthenticated: boolean;
}
