import type { ReviewWithMetadata } from '@/features/review/api/getReviewsAction';

import { formatDotDate, parseReviewDate } from '@/shared/lib/date';

import ReviewPreviewCard from './ReviewPreviewCard';
import * as styles from './ReviewPreviewCarousel.css';

export default function ReviewPreviewCarousel({
  reviews,
  menuName,
  href,
}: {
  reviews: ReviewWithMetadata[];
  menuName: string;
  href: string;
}) {
  return (
    <div className={styles.carousel}>
      {reviews.map(review => (
        <ReviewPreviewCard
          key={review.id}
          {...review}
          href={`${href}#review-${review.id}`}
          menuName={menuName}
          dateLabel={formatDotDate(parseReviewDate(review.createdAt))}
          className={styles.card}
        />
      ))}
    </div>
  );
}
