import { Star } from 'lucide-react';

import { fetchReviewCount } from '@/features/review/api/fetchReviewCount';
import { fetchReviewRating } from '@/features/review/api/fetchReviewRating';
import { fetchReviewRatingAverage } from '@/features/review/api/fetchReviewRatingAverage';

import { type FoodCourt } from '@/shared/api';

import * as styles from './ReviewRating.css';

interface ReviewRatingSectionProps {
  type: FoodCourt;
  foodId: number;
}

const STARS = ['5', '4', '3', '2', '1'] as const;

export default async function ReviewRating({
  type,
  foodId,
}: ReviewRatingSectionProps) {
  const [rating, reviewCount, averageRating] = await Promise.all([
    fetchReviewRating(type, foodId),
    fetchReviewCount(type, foodId),
    fetchReviewRatingAverage(type, foodId),
  ]);

  if (reviewCount === 0) {
    return null;
  }

  const roundedAverage = Math.round(averageRating ?? 0);

  return (
    <div className={styles.container}>
      <div className={styles.summary}>
        <div className={styles.summaryInner}>
          <p className={styles.average}>{(averageRating ?? 0).toFixed(1)}</p>
          <div className={styles.stars}>
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                size={16}
                className={
                  index < roundedAverage ? styles.starFilled : styles.starEmpty
                }
              />
            ))}
          </div>
        </div>
      </div>

      <div className={styles.distribution}>
        {STARS.map(star => {
          const count = rating[star];
          const percentage = (count / reviewCount) * 100;

          return (
            <div key={star} className={styles.row}>
              <span className={styles.label}>{star}점</span>
              <div className={styles.bar}>
                <div
                  className={styles.barFill}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className={styles.count}>{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
