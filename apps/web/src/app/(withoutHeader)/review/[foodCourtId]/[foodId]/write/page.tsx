import {
  ReviewPageErrorFallback,
  ReviewWritePage,
  ReviewWritePageProps,
} from '@/page/review';

import { AsyncBoundary, Loader } from '@/shared/ui';

const Page = async (props: ReviewWritePageProps) => {
  return (
    <AsyncBoundary
      pendingFallback={<Loader />}
      rejectedFallback={ReviewPageErrorFallback}
    >
      <ReviewWritePage {...props} />
    </AsyncBoundary>
  );
};

export default Page;
