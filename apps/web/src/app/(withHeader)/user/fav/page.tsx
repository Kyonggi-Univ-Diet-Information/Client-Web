import { UserFavReviewPage, UserPageErrorFallback } from '@/page/user';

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
        <UserFavReviewPage />
      </PageContainer>
    </AsyncBoundary>
  );
};

export default Page;
