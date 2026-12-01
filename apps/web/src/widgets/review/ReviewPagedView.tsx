import type { PagedReviewResponse } from '@/features/review/api/reviewSWR';

import type { ReviewSort } from '@/entities/review/api/api.type';


import { type FoodCourt } from '@/shared/api';

import ReviewInfiniteList from './ReviewInfiniteList';

interface ReviewPagedViewProps {
  type: FoodCourt;
  foodId: number;
  initialData: PagedReviewResponse;
  sort?: ReviewSort;
  hasImage?: boolean;
}

export default function ReviewPagedView({
  type,
  foodId,
  initialData,
  sort,
  hasImage,
}: ReviewPagedViewProps) {
  if (initialData.content.length === 0) {
    const emptyMessage = hasImage
      ? '사진이 첨부된 리뷰가 없어요.'
      : '아직 작성된 리뷰가 없어요.';

    return (
      <div className='mt-10 text-center font-medium text-grey-500'>
        {emptyMessage}
      </div>
    );
  }

  return (
    <ReviewInfiniteList
      key={`${sort}-${hasImage ?? ''}`}
      type={type}
      foodId={foodId}
      initialData={initialData}
      sort={sort}
      hasImage={hasImage}
    />
  );
}
