import { type FoodCourt } from '@/shared/api';
import { createMutateMatcher, memberKeys, reviewKeys } from '@/shared/lib';

// 리뷰를 지운 뒤 SWR에서 다시 불러와야 하는 키 — 해당 음식의 리뷰 목록(모든 페이지·정렬·필터)과 내 리뷰 목록
export function createReviewDeleteMatcher(
  type: FoodCourt,
  foodId: number,
): (key: unknown) => boolean {
  return createMutateMatcher(
    reviewKeys.byFood(type, foodId),
    memberKeys.reviews(0),
  );
}
