import { Section } from '@kiryong/design-system';

import { getRecentReviewsAction } from '@/features/review/api/getRecentReviewsAction';

import RecentReviewFeed from './RecentReviewFeed';

export default async function RecentReviewView() {
  const initialData = await getRecentReviewsAction(0);

  return (
    <Section className='min-w-0'>
      <RecentReviewFeed initialData={initialData} />
    </Section>
  );
}
