import {
  UserFavReviewPage,
  UserFavReviewPageSkeleton,
  UserPageErrorFallback,
} from '@/page/user';

import { PageContainer } from '@/widgets/layout';

import { AsyncBoundary } from '@/shared/ui';

import { subPageContainer } from '../page.css';

const Page = () => {
  return (
    <AsyncBoundary
      pendingFallback={<UserFavReviewPageSkeleton />}
      rejectedFallback={UserPageErrorFallback}
    >
      <PageContainer className={subPageContainer}>
        <UserFavReviewPage />
      </PageContainer>
    </AsyncBoundary>
  );
};

export default Page;
