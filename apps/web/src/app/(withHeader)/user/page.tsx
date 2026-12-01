import { UserPage, UserPageErrorFallback } from '@/page/user';

import { PageContainer } from '@/widgets/layout';

import { AsyncBoundary, Loader } from '@/shared/ui';

export const dynamic = 'force-dynamic';

export default async function Page() {
  return (
    <AsyncBoundary
      pendingFallback={<Loader />}
      rejectedFallback={UserPageErrorFallback}
    >
      <PageContainer className='gap-0 bg-grey-100'>
        <UserPage />
      </PageContainer>
    </AsyncBoundary>
  );
}
