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
import { usePreventTopOverscroll } from '@/shared/lib/usePreventTopOverscroll';

import UserFavReviewCard from './UserFavReviewCard';
import { UserFavReviewPageSkeleton } from './UserPageSkeleton';
import * as styles from './UserReviewList.css';
import UserReviewTabs from './UserReviewTabs';

const FAV_REVIEWS_FILTERED_KEY = [
  ...memberKeys.favReviews(0),
  'filtered',
] as const;

export default function UserFavReviewListClient() {
  usePreventTopOverscroll();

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
    <div className={styles.container}>
      <div className={styles.tabsWrapper}>
        <div className={styles.tabs}>
          <UserReviewTabs
            activeTab='fav'
            myCount={myCount}
            likedCount={likedCount}
          />
        </div>
        <div className={styles.tabsBorder} />
      </div>

      {isLoading ? (
        <UserFavReviewPageSkeleton />
      ) : data?.content.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyText}>공감한 리뷰가 없어요.</p>
          <Link href='/review' className={styles.emptyAction}>
            리뷰 보러가기
            <ChevronRight size={14} />
          </Link>
        </div>
      ) : (
        <div className={styles.list}>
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
