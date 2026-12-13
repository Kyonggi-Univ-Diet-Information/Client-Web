import { Section } from '@kiryong/design-system';

import { getRecentReviewsAction } from './getRecentReviewsAction';
import RecentReviewFeed from './RecentReviewFeed';
import * as styles from './RecentReviewView.css';

export default async function RecentReviewView() {
  const initialData = await getRecentReviewsAction(0);

  return (
    <Section className={styles.section}>
      <Section.Header title='전체 리뷰' />
      <RecentReviewFeed initialData={initialData} />
    </Section>
  );
}
