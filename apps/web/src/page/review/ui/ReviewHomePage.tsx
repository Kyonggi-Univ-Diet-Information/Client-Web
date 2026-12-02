// import { Suspense } from 'react';
// import CampusTopMenuTabs from '@/widgets/campus/CampusTopMenuTabs';
// import type { TopMenuPeriod } from '@/features/campus/api/fetchTopMenu';

import CampusTopMenu from '@/widgets/campus/CampusTopMenu';
import RecentReviewView from '@/widgets/review/RecentReviewView';

import { AsyncBoundary, Loader, SectionErrorFallback } from '@/shared/ui';

export default async function ReviewHomePage() {
  return (
    <div className='md:px-gutter grid grid-cols-1 gap-6 px-4 lg:grid-cols-2'>
      <div className='flex flex-col gap-4'>
        {/* <Suspense><CampusTopMenuTabs /></Suspense> */}
        <AsyncBoundary
          pendingFallback={<Loader />}
          rejectedFallback={SectionErrorFallback}
        >
          <CampusTopMenu />
        </AsyncBoundary>
      </div>
      <div className='bg-grey-100 relative left-1/2 h-1.5 w-screen -translate-x-1/2 lg:hidden' />
      <AsyncBoundary
        pendingFallback={<Loader />}
        rejectedFallback={SectionErrorFallback}
      >
        <RecentReviewView />
      </AsyncBoundary>
    </div>
  );
}
