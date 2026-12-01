import { CampusPageErrorFallback } from '@/page/campus';
import { DormMenuPage, DormMenuPageProps } from '@/page/dorm';


import { generateDormDayParams } from '@/features/dorm/api/generateStaticParams';

import { AsyncBoundary, Loader } from '@/shared/ui';

export function generateStaticParams() {
  return generateDormDayParams();
}

const Page = async (props: DormMenuPageProps) => {
  return (
    <AsyncBoundary
      pendingFallback={<Loader />}
      rejectedFallback={CampusPageErrorFallback}
    >
      <DormMenuPage {...props} />
    </AsyncBoundary>
  );
};

export default Page;
