import CampusTopMenu from '@/widgets/campus/CampusTopMenu';
import RecentReviewView from '@/widgets/review/RecentReviewView';

import { AsyncBoundary, SectionErrorFallback } from '@/shared/ui';

import ReviewHomePageSkeleton from './ReviewHomePageSkeleton';

export default async function ReviewHomePage() {
  return (
    <AsyncBoundary
      pendingFallback={<ReviewHomePageSkeleton />}
      rejectedFallback={SectionErrorFallback}
    >
      <div className='md:px-gutter grid grid-cols-1 gap-6 px-4 lg:grid-cols-2'>
        <div className='flex flex-col gap-4'>
          <CampusTopMenu />
        </div>
        <div className='bg-grey-100 relative left-1/2 h-1.5 w-screen -translate-x-1/2 lg:hidden' />
        <RecentReviewView />
      </div>
    </AsyncBoundary>
  );
}
