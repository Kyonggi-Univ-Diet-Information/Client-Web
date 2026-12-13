'use client';

import { Star } from 'lucide-react';
import Link from 'next/link';

import type { RecentReview } from '@/entities/review/api/api.type';
import { getReviewKeywordLabels } from '@/entities/review/model/reviewKeywords';

import { FOOD_COURT_ID, FOOD_COURT_NAME } from '@/shared/api';
import { getRelativeDate, parseReviewDate } from '@/shared/lib/date';

import DeleteReviewButton from './DeleteReviewButton';
import * as styles from './UserReviewCard.css';

interface UserReviewCardProps {
  review: RecentReview;
}

export default function UserReviewCard({ review }: UserReviewCardProps) {
  const {
    reviewId,
    foodId,
    foodName,
    restaurantType,
    rating,
    content,
    createdAt,
    saltLevel,
    spicyLevel,
    portionLevel,
    valueLevel,
  } = review;

  const keywordLabels = getReviewKeywordLabels({
    saltLevel,
    spicyLevel,
    portionLevel,
    valueLevel,
  });
  const relativeDate = getRelativeDate(parseReviewDate(createdAt));

  const href = `/review/${FOOD_COURT_ID[restaurantType]}/${foodId}#review-${reviewId}`;

  return (
    <Link href={href} className={styles.card}>
      <span
        className={styles.action}
        onClick={e => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <DeleteReviewButton
          reviewId={reviewId}
          foodId={foodId}
          restaurantType={restaurantType}
        />
      </span>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <div className={styles.titleRow}>
            <p className={styles.foodName}>{foodName}</p>
          </div>
          <div className={styles.metaRow}>
            <div className={styles.stars}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={i < rating ? styles.starFilled : styles.starEmpty}
                />
              ))}
            </div>
            <p className={styles.meta}>
              {FOOD_COURT_NAME[restaurantType]} · {relativeDate}
            </p>
          </div>
        </div>

        {keywordLabels.length > 0 && (
          <ul className={styles.keywords}>
            {keywordLabels.map(label => (
              <li key={label} className={styles.keyword}>
                {label}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.body}>
        <hr className={styles.divider} />
        <p className={styles.content}>{content}</p>
      </div>
    </Link>
  );
}
