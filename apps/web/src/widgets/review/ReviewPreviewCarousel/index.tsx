import type { ReviewWithMetadata } from '@/entities/review/api/getReviewsAction';

import { formatDotDate, parseReviewDate } from '@/shared/lib';

import ReviewPreviewCard from '../ReviewPreviewCard';
import * as styles from './index.css';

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
