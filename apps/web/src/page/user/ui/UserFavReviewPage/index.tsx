import { AppBarTitle } from '@/shared/ui';

import UserFavReviewListClient from '../UserFavReviewListClient';

export default function UserFavReviewPage() {
  return (
    <>
      <AppBarTitle title='리뷰관리' />
      <UserFavReviewListClient />
    </>
  );
}
