'use client';

import { ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import useSWR from 'swr';

import {
  userFavReviewsFetcher,
  userReviewsFetcher,
} from '@/features/user/api/userSWR';

import { getRecentMenus, type RecentMenu } from '@/entities/campus/model/recentMenus';

import { FOOD_COURT_ID } from '@/shared/api';
import { RESTAURANT_ID_BY_NAME } from '@/shared/constants/campus/restaurant';
import { memberKeys } from '@/shared/lib/queryKey';

import RecentMenuSheet from './RecentMenuSheet';
import { UserReviewPageSkeleton } from './UserPageSkeleton';
import UserReviewCard from './UserReviewCard';
import UserReviewTabs from './UserReviewTabs';

const CAMPUS_HREF = `/campus/${FOOD_COURT_ID.KYONGSUL}/${RESTAURANT_ID_BY_NAME.MANKWON}`;

export default function UserReviewListClient() {
  const router = useRouter();
  const [recentMenus, setRecentMenus] = useState<RecentMenu[] | null>(null);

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

  const handleWriteReview = () => {
    const menus = getRecentMenus();
    if (menus.length === 0) {
      router.push(CAMPUS_HREF);
      return;
    }
    setRecentMenus(menus);
  };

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
          <button
            type='button'
            onClick={handleWriteReview}
            className='bg-kakao-label flex items-center gap-1 rounded-full py-3 pr-2 pl-3 text-sm font-semibold text-white shadow-md'
          >
            리뷰 작성하기
            <ChevronRight size={14} />
          </button>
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

      {recentMenus && (
        <RecentMenuSheet
          menus={recentMenus}
          campusHref={CAMPUS_HREF}
          onClose={() => setRecentMenus(null)}
        />
      )}
    </div>
  );
}
