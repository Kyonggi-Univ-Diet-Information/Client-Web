import {
  UserPageErrorFallback,
  UserReviewPage,
  UserReviewPageSkeleton,
} from '@/page/user';

import { PageContainer } from '@/widgets/layout';

import { AsyncBoundary } from '@/shared/ui';

import { subPageContainer } from '../page.css';

const Page = () => {
  return (
    <AsyncBoundary
      pendingFallback={<UserReviewPageSkeleton />}
      rejectedFallback={UserPageErrorFallback}
    >
      <PageContainer className={subPageContainer}>
        <UserReviewPage />
      </PageContainer>
    </AsyncBoundary>
  );
};

export default Page;
