import { UserPageErrorFallback, UserReviewPage, UserReviewPageSkeleton } from '@/page/user';

import { PageContainer } from '@/widgets/layout';

import { AsyncBoundary } from '@/shared/ui';

const Page = () => {
  return (
    <AsyncBoundary
      pendingFallback={<UserReviewPageSkeleton />}
      rejectedFallback={UserPageErrorFallback}
    >
      <PageContainer className='bg-grey-75'>
        <UserReviewPage />
      </PageContainer>
    </AsyncBoundary>
  );
};

export default Page;
