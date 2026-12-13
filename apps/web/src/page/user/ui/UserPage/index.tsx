import { Suspense } from 'react';

import { fetchUserFavReview } from '@/entities/review/api/fetchUserFavReview';
import { fetchUserReview } from '@/entities/review/api/fetchUserReview';
import { fetchUserFavMenu } from '@/entities/user/api/fetchUserFavMenu';
import { fetchUserInfo } from '@/entities/user/api/fetchUserInfo';

import UserPageClient from '../UserPageClient';
import UserPageSkeleton from '../UserPageSkeleton';

export default async function UserPage() {
  const [userInfo, userFavReview, userReview, userFavMenu] = await Promise.all([
    fetchUserInfo(),
    fetchUserFavReview(0),
    fetchUserReview(0),
    fetchUserFavMenu(0),
  ]);

  return (
    <Suspense fallback={<UserPageSkeleton />}>
      <UserPageClient
        userInfo={userInfo}
        likedReviewCount={userFavReview.totalElements}
        writtenReviewCount={userReview.totalElements}
        favMenuCount={userFavMenu.totalElements}
      />
    </Suspense>
  );
}
