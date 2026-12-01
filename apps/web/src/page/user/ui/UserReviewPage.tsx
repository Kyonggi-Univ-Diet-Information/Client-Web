import { Card, Title } from '@kiryong/design-system';
import React, { Suspense } from 'react';

import { CampusMenuName } from '@/widgets/campus';

import { fetchUserReview } from '@/features/user/api/fetchUserReview';

import { FOOD_COURT_ID, FOOD_COURT_NAME } from '@/shared/api';
import { getRelativeDate, parseReviewDate } from '@/shared/lib/date';

import { UserReviewPageSkeleton } from './UserPageSkeleton';

export default async function UserReviewPage() {
  const data = await fetchUserReview(0);

  return (
    <>
      <div className='md:px-gutter flex flex-col gap-1 px-4'>
        <Title>작성한 리뷰</Title>
        <p className='text-sm text-grey-500'>
          내가 작성한 리뷰를 확인할 수 있습니다.
        </p>
      </div>

      <Suspense fallback={<UserReviewPageSkeleton />}>
        {data?.content.length === 0 && (
          <div className='mt-10 text-center text-grey-500'>
            작성한 리뷰가 없어요!
          </div>
        )}
        <div className='md:px-gutter flex flex-col gap-2 px-4'>
          {data?.content.map(review => (
            <Card
              key={`${review.reviewId}-${review.foodId}`}
              href={`/review/${FOOD_COURT_ID[review.restaurantType]}/${review.foodId}`}
              className='max-h-34 min-h-30'
            >
              <div className='flex items-center justify-between'>
                <span className='font-tossFace'>
                  {'⭐️'.repeat(review.rating)}
                </span>
                <p className='flex items-center gap-1 text-sm'>
                  {getRelativeDate(parseReviewDate(review.createdAt))}
                </p>
              </div>
              <p className='flex items-center gap-1.5 text-sm font-semibold'>
                <span className='rounded-full border px-1.5 py-0.5 text-xs font-medium'>
                  {FOOD_COURT_NAME[review.restaurantType]}
                </span>

                <CampusMenuName
                  foodCourt={review.restaurantType}
                  menuId={review.foodId}
                />
              </p>

              <p className='line-clamp-2 text-sm'>{review.content}</p>
            </Card>
          ))}
        </div>
      </Suspense>
    </>
  );
}
