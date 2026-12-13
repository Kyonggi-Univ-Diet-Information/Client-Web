import {
  ReviewPage,
  ReviewPageErrorFallback,
  ReviewPageSkeleton,
  ReviewPageProps,
} from '@/page/review';

import { AsyncBoundary } from '@/shared/ui';

const Page = async (props: ReviewPageProps) => {
  return (
    <AsyncBoundary
      pendingFallback={<ReviewPageSkeleton />}
      rejectedFallback={ReviewPageErrorFallback}
    >
      <ReviewPage {...props} />
    </AsyncBoundary>
  );
};

export default Page;
