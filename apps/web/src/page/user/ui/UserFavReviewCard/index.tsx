'use client';

import { Star } from 'lucide-react';
import Link from 'next/link';

import ReviewActionMenu from '@/widgets/review/ReviewActionMenu';
import ReviewFavButton from '@/widgets/review/ReviewFavButton';

import type { RecentReview } from '@/entities/review/api/api.type';
import { getReviewKeywordLabels } from '@/entities/review/model/reviewKeywords';

import { FOOD_COURT_ID, FOOD_COURT_NAME } from '@/shared/api';
import { getRelativeDate, parseReviewDate } from '@/shared/lib';

import * as styles from '../UserReviewCard/index.css';

interface UserFavReviewCardProps {
  review: RecentReview;
  isAuthenticated: boolean;
}

export default function UserFavReviewCard({
  review,
  isAuthenticated,
}: UserFavReviewCardProps) {
  const {
    reviewId,
    foodId,
    foodName,
    restaurantType,
    rating,
    content,
    createdAt,
    memberName,
    likedCount,
    saltLevel,
    spicyLevel,
    portionLevel,
    valueLevel,
  } = review;

  const maskedName = memberName
    ? memberName.length > 1
      ? memberName.charAt(0) + '**'
      : '기**'
    : '기**';

  const keywordLabels = getReviewKeywordLabels({
    saltLevel,
    spicyLevel,
    portionLevel,
    valueLevel,
  });
  const relativeDate = getRelativeDate(parseReviewDate(createdAt));

  const href = `/review/${FOOD_COURT_ID[restaurantType]}/${foodId}#review-${reviewId}`;

  return (
    <Link href={href} className={styles.cardCompact}>
      {isAuthenticated && (
        <span
          className={styles.action}
          onClick={e => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <ReviewActionMenu
            type={restaurantType}
            foodId={foodId}
            reviewId={reviewId}
            isMyReview={false}
          />
        </span>
      )}
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <div className={styles.titleRow}>
            <p className={styles.foodName}>{foodName}</p>
          </div>
          <div className={styles.metaRow}>
            <div className={styles.ratingGroup}>
              <Star size={18} className={styles.starFilled} />
              <p className={styles.ratingText}>{rating.toFixed(1)}</p>
            </div>
            <p className={styles.meta}>
              {FOOD_COURT_NAME[restaurantType]} · {maskedName} · {relativeDate}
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

      <div
        className={styles.footer}
        onClick={e => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <ReviewFavButton
          type={restaurantType}
          reviewId={reviewId}
          reviewRating={rating}
          initialIsLiked={true}
          likedCount={likedCount}
          isAuthenticated={isAuthenticated}
        />
      </div>
    </Link>
  );
}
