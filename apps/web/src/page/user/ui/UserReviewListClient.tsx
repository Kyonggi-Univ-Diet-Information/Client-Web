'use client';

import { ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import useSWR from 'swr';

import {
  userFavReviewsFetcher,
  userReviewsFetcher,
} from '@/features/user/api/userSWR';

import {
  getRecentMenus,
  type RecentMenu,
} from '@/entities/campus/model/recentMenus';

import { FOOD_COURT_ID } from '@/shared/api';
import { RESTAURANT_ID_BY_NAME } from '@/shared/constants/campus/restaurant';
import { memberKeys } from '@/shared/lib/queryKey';
import { usePreventTopOverscroll } from '@/shared/lib/usePreventTopOverscroll';

import RecentMenuSheet from './RecentMenuSheet';
import { UserReviewPageSkeleton } from './UserPageSkeleton';
import UserReviewCard from './UserReviewCard';
import * as styles from './UserReviewList.css';
import UserReviewTabs from './UserReviewTabs';

const CAMPUS_HREF = `/campus/${FOOD_COURT_ID.KYONGSUL}/${RESTAURANT_ID_BY_NAME.MANKWON}`;

export default function UserReviewListClient() {
  usePreventTopOverscroll();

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
    <div className={styles.container}>
      <div className={styles.tabsWrapper}>
        <div className={styles.tabs}>
          <UserReviewTabs
            activeTab='my'
            myCount={myCount}
            likedCount={likedCount}
          />
        </div>
        <div className={styles.tabsBorder} />
      </div>

      {reviewsLoading ? (
        <UserReviewPageSkeleton />
      ) : reviewsData?.content.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyText}>내가 쓴 리뷰가 없어요.</p>
          <button
            type='button'
            onClick={handleWriteReview}
            className={styles.emptyAction}
          >
            리뷰 작성하기
            <ChevronRight size={14} />
          </button>
        </div>
      ) : (
        <div className={styles.list}>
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
