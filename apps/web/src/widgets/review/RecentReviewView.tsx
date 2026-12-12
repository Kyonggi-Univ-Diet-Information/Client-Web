import { Section } from '@kiryong/design-system';

import { getRecentReviewsAction } from './getRecentReviewsAction';
import RecentReviewFeed from './RecentReviewFeed';

export default async function RecentReviewView() {
  const initialData = await getRecentReviewsAction(0);

  return (
    <Section className='min-w-0'>
      <Section.Header title='전체 리뷰' />
      <RecentReviewFeed initialData={initialData} />
    </Section>
  );
}
