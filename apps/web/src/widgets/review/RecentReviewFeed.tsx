'use client';

import { useCallback, useEffect, useRef } from 'react';
import useSWRInfinite from 'swr/infinite';

import { getRecentReviewsAction } from '@/features/review/api/getRecentReviewsAction';

import type { RecentReviewPageResponse } from '@/entities/review/api/api.model';
import type { RecentReview } from '@/entities/review/api/api.type';
import type { ReviewKeywordLevel } from '@/entities/review/api/api.type';

import { FOOD_COURT_ID, FOOD_COURT_NAME } from '@/shared/api';
import { getRelativeDate, parseReviewDate } from '@/shared/lib/date';
import { Loader } from '@/shared/ui';

type ReviewWithMenuName = RecentReview & { menuName: string };

interface RecentReviewFeedProps {
  initialData: RecentReviewPageResponse;
}

const getKey = (
  pageIndex: number,
  prev: RecentReviewPageResponse | null,
) => {
  if (prev && prev.last) return null;
  return ['recent-reviews', pageIndex] as const;
};

const fetcher = async ([, pageNo]: readonly ['recent-reviews', number]) => {
  return getRecentReviewsAction(pageNo);
};

export default function RecentReviewFeed({ initialData }: RecentReviewFeedProps) {
  const { data, size, setSize, isValidating } =
    useSWRInfinite<RecentReviewPageResponse>(getKey, fetcher, {
      fallbackData: [initialData],
      revalidateFirstPage: false,
      revalidateOnFocus: false,
      dedupingInterval: 0,
    });

  const reviews = data ? data.flatMap(page => page.reviews) : [];
  const isLast = data ? data[data.length - 1].last : false;
  const isLoadingMore = isValidating && size > 1;

  const observerRef = useRef<HTMLDivElement>(null);

  const fetchMore = useCallback(() => {
    if (isValidating || isLast) return;
    setSize(size + 1);
  }, [isValidating, isLast, setSize, size]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !isLast && !isValidating) {
          fetchMore();
        }
      },
      { threshold: 0, rootMargin: '200px' },
    );

    if (observerRef.current) observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [isLast, isValidating, fetchMore]);

  return (
    <div className='flex flex-col gap-2.5'>
      {reviews.map(review => (
        <RecentReviewCard key={review.reviewId} review={review} />
      ))}

      {!isLast && (
        <div ref={observerRef} className='flex h-20 items-center justify-center'>
          {isLoadingMore && <Loader className='size-10' />}
        </div>
      )}
    </div>
  );
}

function RecentReviewCard({ review }: { review: ReviewWithMenuName }) {
  const foodCourt = review.restaurantType;
  const href = `/review/${FOOD_COURT_ID[foodCourt]}/${review.foodId}#review-${review.reviewId}`;
  const dateLabel = getRelativeDate(parseReviewDate(review.createdAt));

  const keywords: string[] = [];
  if (review.saltLevel) keywords.push(`짠맛 ${levelLabel(review.saltLevel)}`);
  if (review.spicyLevel) keywords.push(`매운맛 ${levelLabel(review.spicyLevel)}`);
  if (review.portionLevel) keywords.push(`양 ${levelLabel(review.portionLevel)}`);
  if (review.valueLevel) keywords.push(`가성비 ${levelLabel(review.valueLevel)}`);

  return (
    <a
      href={href}
      className='flex flex-col gap-3.5 rounded-lg border border-grey-100 bg-white px-5 py-5 transition-colors hover:bg-grey-50 active:bg-grey-50'
    >
      <div className='flex items-center justify-between'>
        <div>
          <p className='text-body-sm font-semibold text-grey-900'>
            {maskName(review.memberName)}
          </p>
          <p className='text-xs text-grey-500'>{dateLabel}</p>
        </div>
        <div className='flex items-center gap-0.5'>
          <span className='font-tossFace text-sm'>⭐</span>
          <span className='text-base font-semibold text-grey-900'>
            {review.rating.toFixed(1)}
          </span>
        </div>
      </div>

      <div className='flex flex-col gap-1.5'>
        <p className='flex items-center gap-1.5 text-sm font-semibold text-grey-900'>
          <span className='shrink-0 rounded-full bg-grey-50 px-2 py-0.5 text-xs font-medium text-grey-600'>
            {FOOD_COURT_NAME[foodCourt]}
          </span>
          {review.menuName}
        </p>
        <p className='line-clamp-2 text-sm leading-19 text-grey-500'>
          {review.content}
        </p>
      </div>

      {keywords.length > 0 && (
        <ul className='flex flex-wrap gap-1.5'>
          {keywords.map(kw => (
            <li
              key={kw}
              className='rounded-full bg-grey-50 px-2.5 py-1 text-xs text-grey-600'
            >
              {kw}
            </li>
          ))}
        </ul>
      )}
    </a>
  );
}

function maskName(name?: string): string {
  if (!name || name.length <= 1) return '기**';
  return name.charAt(0) + '**';
}

function levelLabel(level: ReviewKeywordLevel): string {
  if (level === 'LOW') return '적음';
  if (level === 'HIGH') return '많음';
  return '보통';
}
