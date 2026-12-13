'use client';

import { Star } from 'lucide-react';
import Link from 'next/link';

import ReviewActionMenu from '@/widgets/review/ReviewActionMenu';
import ReviewFavButton from '@/widgets/review/ReviewFavButton';

import type { RecentReview } from '@/entities/review/api/api.type';
import { getReviewKeywordLabels } from '@/entities/review/model/reviewKeywords';

import { FOOD_COURT_ID, FOOD_COURT_NAME } from '@/shared/api';
import { getRelativeDate, parseReviewDate } from '@/shared/lib/date';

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
    <Link
      href={href}
      className='relative flex flex-col gap-2.5 rounded-2xl bg-white px-2.5 py-3.5'
    >
      {isAuthenticated && (
        <span
          className='absolute top-3.5 right-3.5'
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
      <div className='flex flex-col gap-3'>
        <div className='flex flex-col gap-1.5'>
          <div className='flex items-center px-0.5'>
            <p className='text-base font-semibold leading-21 tracking-tight-5 text-grey-900'>
              {foodName}
            </p>
          </div>
          <div className='flex items-center gap-1.5 px-0.5'>
            <div className='flex items-center gap-0.5'>
              <Star size={18} className='fill-primary-500 text-primary-500' />
              <p className='text-sm font-bold leading-21 text-grey-900'>
                {rating.toFixed(1)}
              </p>
            </div>
            <p className='text-body-sm leading-18 text-grey-500'>
              {FOOD_COURT_NAME[restaurantType]} · {maskedName} · {relativeDate}
            </p>
          </div>
        </div>

        {keywordLabels.length > 0 && (
          <ul className='flex items-center gap-1.5 overflow-x-auto px-0.5'>
            {keywordLabels.map(label => (
              <li
                key={label}
                className='shrink-0 rounded-full border border-grey-300 px-2.5 py-1 text-body-sm leading-18 text-grey-900'
              >
                {label}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className='flex flex-col gap-3 px-0.5'>
        <hr className='border-grey-200' />
        <p className='text-sm leading-21 tracking-tight-3 text-grey-900'>
          {content}
        </p>
      </div>

      <div
        className='flex justify-end'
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
