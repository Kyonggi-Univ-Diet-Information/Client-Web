import { FOOD_COURT } from '@/shared/api';
import { memberKeys, reviewKeys } from '@/shared/lib';

import { createReviewDeleteMatcher } from './reviewDeleteMatcher';

describe('createReviewDeleteMatcher', () => {
  const type = FOOD_COURT.KYONGSUL;
  const foodId = 123;
  const matcher = createReviewDeleteMatcher(type, foodId);

  it('해당 음식의 리뷰 목록 키를 모든 페이지·정렬·필터에 대해 매칭한다', () => {
    expect(matcher(reviewKeys.byFood(type, foodId))).toBe(true);
    expect(matcher(reviewKeys.paged(type, foodId))).toBe(true);
    expect(matcher(reviewKeys.paged(type, foodId, 2, 'LATEST', true))).toBe(
      true,
    );
  });

  it('내 리뷰 목록 키를 매칭한다', () => {
    expect(matcher(memberKeys.reviews(0))).toBe(true);
  });

  it('다른 음식·다른 식당의 리뷰 키는 매칭하지 않는다', () => {
    expect(matcher(reviewKeys.byFood(type, 999))).toBe(false);
    expect(matcher(reviewKeys.byFood(FOOD_COURT.E_SQUARE, foodId))).toBe(
      false,
    );
  });

  it('관련 없는 키는 매칭하지 않는다', () => {
    expect(matcher(memberKeys.favReviews(0))).toBe(false);
    expect(matcher(reviewKeys.recent())).toBe(false);
    expect(matcher('reviews')).toBe(false);
  });
});
