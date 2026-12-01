import { HomePage, HomePageErrorFallback } from '@/page/home';

import { AsyncBoundary, Loader } from '@/shared/ui';

const Page = () => {
  return (
    <AsyncBoundary
      pendingFallback={<Loader />}
      rejectedFallback={HomePageErrorFallback}
    >
      <HomePage />
    </AsyncBoundary>
  );
};

export default Page;
