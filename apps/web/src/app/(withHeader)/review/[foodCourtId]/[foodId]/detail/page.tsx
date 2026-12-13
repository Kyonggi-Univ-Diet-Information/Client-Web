import {
  ReviewDetailPage,
  ReviewDetailPageSkeleton,
  ReviewPageErrorFallback,
  ReviewDetailPageProps,
} from '@/page/review';

import { AsyncBoundary } from '@/shared/ui';

const Page = async (props: ReviewDetailPageProps) => {
  return (
    <AsyncBoundary
      pendingFallback={<ReviewDetailPageSkeleton />}
      rejectedFallback={ReviewPageErrorFallback}
    >
      <ReviewDetailPage {...props} />
    </AsyncBoundary>
  );
};

export default Page;
