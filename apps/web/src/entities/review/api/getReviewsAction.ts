'use server';

import type {
  EsquareFoodReviewRes,
  FetchReviewLikedRes,
  KyongsulFoodReviewRes,
  Review,
  ReviewSort,
  SallyBoxFoodReviewRes,
} from '@/entities/review/api/api.type';
import { fetchReviewFavCount } from '@/entities/review/api/fetchReviewFavCount';
import { fetchReviewPaged } from '@/entities/review/api/fetchReviewPaged';
import { fetchUserFavReviewByFoodCourt } from '@/entities/review/api/fetchUserFavReviewByFoodCourt';

import { type FoodCourt } from '@/shared/api';
import { AuthService } from '@/shared/lib';

export interface ReviewWithMetadata extends Review {
  likedCount: number;
  isLiked: boolean;
  isMyReview: boolean;
}

const getReviewIdsFromFaved = (items: FetchReviewLikedRes[]): number[] => {
  if (items.length === 0) return [];

  const first = items[0];
  if ('kyongsulFoodReviewId' in first) {
    return (items as KyongsulFoodReviewRes[]).map(
      item => item.kyongsulFoodReviewId,
    );
  }
  if ('sallyBoxFoodReviewId' in first) {
    return (items as SallyBoxFoodReviewRes[]).map(
      item => item.sallyBoxFoodReviewId,
    );
  }
  if ('esquareFoodReviewId' in first) {
    return (items as EsquareFoodReviewRes[]).map(
      item => item.esquareFoodReviewId,
    );
  }
  return [];
};

const enrichReviews = async (
  reviews: Review[],
  isAuthenticated: boolean,
  likedReviewIds: number[],
  userInfo: { name: string } | null,
  type: FoodCourt,
): Promise<ReviewWithMetadata[]> => {
  return Promise.all(
    reviews.map(async review => {
      const likedCount = await fetchReviewFavCount(type, review.id);
      return {
        ...review,
        likedCount,
        isLiked: isAuthenticated && likedReviewIds.includes(review.id),
        isMyReview: userInfo?.name === review.memberName,
      };
    }),
  );
};

export async function getReviewsAction(
  type: FoodCourt,
  foodId: number,
  pageNo: number,
  sort?: ReviewSort,
  hasImage?: boolean,
) {
  const [isAuthenticated, userInfo, { bestReviews, reviews }] =
    await Promise.all([
      AuthService.isAuthenticated(),
      AuthService.getUserInfo(),
      fetchReviewPaged(type, foodId, pageNo, sort, hasImage),
    ]);

  const likedReviewItems = isAuthenticated ? await fetchUserFavReviewByFoodCourt(type) : [];
  const likedReviewIds = getReviewIdsFromFaved(likedReviewItems);

  const [bestReviewsWithMetadata, reviewsWithMetadata] = await Promise.all([
    enrichReviews(bestReviews, isAuthenticated, likedReviewIds, userInfo, type),
    enrichReviews(
      reviews.content,
      isAuthenticated,
      likedReviewIds,
      userInfo,
      type,
    ),
  ]);

  return {
    bestReviews: bestReviewsWithMetadata,
    content: reviewsWithMetadata,
    totalPages: reviews.totalPages,
    last: reviews.last,
    pageNo: reviews.number,
    isAuthenticated,
  };
}
