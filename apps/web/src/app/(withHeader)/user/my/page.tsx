import { UserPageErrorFallback, UserReviewPage } from '@/page/user';

import { PageContainer } from '@/widgets/layout';

import { AsyncBoundary, Loader } from '@/shared/ui';

export const dynamic = 'force-dynamic';

const Page = () => {
  return (
    <AsyncBoundary
      pendingFallback={<Loader />}
      rejectedFallback={UserPageErrorFallback}
    >
      <PageContainer>
        <UserReviewPage />
      </PageContainer>
    </AsyncBoundary>
  );
};

export default Page;
