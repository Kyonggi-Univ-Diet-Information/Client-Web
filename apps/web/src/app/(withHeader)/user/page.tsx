import { UserPage, UserPageErrorFallback } from '@/page/user';

import { PageContainer } from '@/widgets/layout';

import { AsyncBoundary, Loader } from '@/shared/ui';

import { userContainer } from './page.css';

export const dynamic = 'force-dynamic';

export default async function Page() {
  return (
    <AsyncBoundary
      pendingFallback={<Loader />}
      rejectedFallback={UserPageErrorFallback}
    >
      <PageContainer className={userContainer}>
        <UserPage />
      </PageContainer>
    </AsyncBoundary>
  );
}
