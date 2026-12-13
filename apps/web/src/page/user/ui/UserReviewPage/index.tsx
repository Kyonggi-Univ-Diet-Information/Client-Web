import { AppBarTitle } from '@/shared/ui';

import UserReviewListClient from '../UserReviewListClient';

export default function UserReviewPage() {
  return (
    <>
      <AppBarTitle title='리뷰관리' />
      <UserReviewListClient />
    </>
  );
}
