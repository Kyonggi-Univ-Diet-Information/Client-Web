import CampusTopMenu from '@/widgets/campus/CampusTopMenu';
import RecentReviewView from '@/widgets/review/RecentReviewView';

import { AsyncBoundary, SectionErrorFallback } from '@/shared/ui';

import * as styles from './ReviewHomePage.css';
import ReviewHomePageSkeleton from './ReviewHomePageSkeleton';

export default async function ReviewHomePage() {
  return (
    <AsyncBoundary
      pendingFallback={<ReviewHomePageSkeleton />}
      rejectedFallback={SectionErrorFallback}
    >
      <div className={styles.grid}>
        <div className={styles.topMenu}>
          <CampusTopMenu />
        </div>
        <div className={styles.divider} />
        <div className={styles.recentReview}>
          <RecentReviewView />
        </div>
      </div>
    </AsyncBoundary>
  );
}
