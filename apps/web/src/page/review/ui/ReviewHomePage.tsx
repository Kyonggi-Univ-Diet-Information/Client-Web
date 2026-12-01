import { CampusTopMenu } from '@/widgets/campus';
import RecentReviewView from '@/widgets/review/RecentReviewView';

import { AsyncBoundary, Loader, SectionErrorFallback } from '@/shared/ui';

export default async function ReviewHomePage() {
  return (
    <div className='md:px-gutter grid grid-cols-1 gap-6 px-4 lg:grid-cols-2'>
      <AsyncBoundary
        pendingFallback={<Loader />}
        rejectedFallback={SectionErrorFallback}
      >
        <CampusTopMenu />
      </AsyncBoundary>
      <AsyncBoundary
        pendingFallback={<Loader />}
        rejectedFallback={SectionErrorFallback}
      >
        <RecentReviewView />
      </AsyncBoundary>
    </div>
  );
}
