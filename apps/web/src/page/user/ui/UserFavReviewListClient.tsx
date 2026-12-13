'use client';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import useSWR from 'swr';

import { useAuth } from '@/features/auth/model/useIsAuthenticated';
import {
  userFavReviewsFetcher,
  userReviewsFetcher,
} from '@/features/user/api/userSWR';

import { FOOD_COURT } from '@/shared/api';
import { memberKeys } from '@/shared/lib/queryKey';

import UserFavReviewCard from './UserFavReviewCard';
import { UserFavReviewPageSkeleton } from './UserPageSkeleton';
import UserReviewTabs from './UserReviewTabs';

const FAV_REVIEWS_FILTERED_KEY = [...memberKeys.favReviews(0), 'filtered'] as const;

export default function UserFavReviewListClient() {
  const { isAuthenticated } = useAuth();

  const { data: reviewsData } = useSWR(
    memberKeys.reviews(0),
    userReviewsFetcher,
    { revalidateOnFocus: false },
  );

  const { data, isLoading } = useSWR(
    FAV_REVIEWS_FILTERED_KEY,
    async (key: typeof FAV_REVIEWS_FILTERED_KEY) => {
      const response = await userFavReviewsFetcher(key);
      const filtered = response.content.filter(
        r => r.restaurantType !== FOOD_COURT.DORMITORY,
      );
      return { ...response, content: filtered };
    },
    { revalidateOnFocus: false },
  );

  const myCount = reviewsData?.totalElements ?? 0;
  const likedCount = data?.totalElements ?? 0;

  return (
    <div className='flex flex-1 flex-col gap-4'>
      <div className='md:px-gutter relative bg-white px-4'>
        <div className='relative z-1'>
          <UserReviewTabs
            activeTab='fav'
            myCount={myCount}
            likedCount={likedCount}
          />
        </div>
        <div className='absolute right-0 bottom-0 left-0 z-0 h-0.5 w-screen bg-gray-200' />
      </div>

      {isLoading ? (
        <UserFavReviewPageSkeleton />
      ) : data?.content.length === 0 ? (
        <div className='flex flex-1 flex-col items-center justify-center gap-3'>
          <p className='text-grey-900 text-sm font-semibold'>
            공감한 리뷰가 없어요.
          </p>
          <Link
            href='/review'
            className='bg-kakao-label flex items-center gap-1 rounded-full py-3 pr-2 pl-3 text-sm font-semibold text-white shadow-md'
          >
            리뷰 보러가기
            <ChevronRight size={14} />
          </Link>
        </div>
      ) : (
        <div className='md:px-gutter flex flex-col gap-2 px-4'>
          {data?.content.map(review => (
            <UserFavReviewCard
              key={`${review.restaurantType}-${review.reviewId}`}
              review={review}
              isAuthenticated={isAuthenticated}
            />
          ))}
        </div>
      )}
    </div>
  );
}
