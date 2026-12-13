import {
  EMPTY_REVIEW_KEYWORDS,
  getReviewKeywordLabels,
} from './reviewKeywords';

describe('getReviewKeywordLabels', () => {
  it('선택한 키워드를 접두어와 함께 문장형 라벨로 만든다', () => {
    expect(
      getReviewKeywordLabels({
        saltLevel: 'HIGH',
        spicyLevel: 'MID',
        portionLevel: 'LOW',
        valueLevel: 'HIGH',
      }),
    ).toEqual(['간이 짜요', '매콤해요', '양이 적어요', '가성비 좋아요']);
  });

  it('선택하지 않은 키워드는 건너뛴다', () => {
    expect(
      getReviewKeywordLabels({ ...EMPTY_REVIEW_KEYWORDS, portionLevel: 'MID' }),
    ).toEqual(['양이 딱 좋아요']);
  });

  it('아무것도 선택하지 않으면 빈 배열을 반환한다', () => {
    expect(getReviewKeywordLabels(EMPTY_REVIEW_KEYWORDS)).toEqual([]);
    expect(getReviewKeywordLabels({})).toEqual([]);
  });
});
