'use client';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import useSWR from 'swr';

import {
  userFavReviewsFetcher,
  userReviewsFetcher,
} from '@/features/user/api/userSWR';

import { memberKeys } from '@/shared/lib/queryKey';

import { UserReviewPageSkeleton } from './UserPageSkeleton';
import UserReviewCard from './UserReviewCard';
import UserReviewTabs from './UserReviewTabs';

export default function UserReviewListClient() {
  const { data: reviewsData, isLoading: reviewsLoading } = useSWR(
    memberKeys.reviews(0),
    userReviewsFetcher,
    { revalidateOnFocus: false },
  );
  const { data: favData } = useSWR(
    memberKeys.favReviews(0),
    userFavReviewsFetcher,
    { revalidateOnFocus: false },
  );

  const myCount = reviewsData?.totalElements ?? 0;
  const likedCount = favData?.totalElements ?? 0;

  return (
    <div className='flex flex-1 flex-col gap-4'>
      <div className='md:px-gutter relative bg-white px-4'>
        <div className='relative z-1'>
          <UserReviewTabs
            activeTab='my'
            myCount={myCount}
            likedCount={likedCount}
          />
        </div>
        <div className='absolute right-0 bottom-0 left-0 z-0 h-0.5 w-screen bg-gray-200' />
      </div>

      {reviewsLoading ? (
        <UserReviewPageSkeleton />
      ) : reviewsData?.content.length === 0 ? (
        <div className='flex flex-1 flex-col items-center justify-center gap-3'>
          <p className='text-grey-900 text-sm font-semibold'>
            내가 쓴 리뷰가 없어요.
          </p>
          <Link
            href='/review'
            className='bg-kakao-label flex items-center gap-1 rounded-full py-3 pr-2 pl-3 text-sm font-semibold text-white shadow-md'
          >
            리뷰 작성하기
            <ChevronRight size={14} />
          </Link>
        </div>
      ) : (
        <div className='md:px-gutter flex flex-col gap-2 px-4'>
          {reviewsData?.content.map(review => (
            <UserReviewCard
              key={`${review.reviewId}-${review.foodId}`}
              review={review}
            />
          ))}
        </div>
      )}
    </div>
  );
}
