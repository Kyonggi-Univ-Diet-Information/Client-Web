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
      <div className='grid grid-cols-1 lg:grid-cols-2'>
        <div className='md:px-gutter px-4 pt-2.5 pb-5'>
          <CampusTopMenu />
        </div>
        <div className='bg-grey-100 h-1.5 w-full lg:hidden' />
        <div className='md:px-gutter px-4 py-6'>
          <RecentReviewView />
        </div>
      </div>
    </AsyncBoundary>
  );
}
