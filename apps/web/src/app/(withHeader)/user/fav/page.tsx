import { UserFavReviewPage, UserFavReviewPageSkeleton, UserPageErrorFallback } from '@/page/user';

import { PageContainer } from '@/widgets/layout';

import { AsyncBoundary } from '@/shared/ui';

const Page = () => {
  return (
    <AsyncBoundary
      pendingFallback={<UserFavReviewPageSkeleton />}
      rejectedFallback={UserPageErrorFallback}
    >
      <PageContainer className='bg-grey-75'>
        <UserFavReviewPage />
      </PageContainer>
    </AsyncBoundary>
  );
};

export default Page;
