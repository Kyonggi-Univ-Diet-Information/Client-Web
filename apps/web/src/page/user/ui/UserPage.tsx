import { Suspense } from 'react';




import { fetchUserFavMenu } from '@/features/user/api/fetchUserFavMenu';
import { fetchUserFavReview } from '@/features/user/api/fetchUserFavReview';
import { fetchUserInfo } from '@/features/user/api/fetchUserInfo';
import { fetchUserReview } from '@/features/user/api/fetchUserReview';

import UserPageClient from './UserPageClient';
import UserPageSkeleton from './UserPageSkeleton';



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
