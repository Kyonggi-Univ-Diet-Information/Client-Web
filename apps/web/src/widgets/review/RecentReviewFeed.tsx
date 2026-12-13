'use client';

import { Star } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useRef } from 'react';
import useSWRInfinite from 'swr/infinite';

import { useAuth } from '@/features/auth/model/useIsAuthenticated';

import type { RecentReviewPageResponse } from '@/entities/review/api/api.model';
import type { RecentReview } from '@/entities/review/api/api.type';
import { getReviewKeywordLabels } from '@/entities/review/model/reviewKeywords';

import { FOOD_COURT_ID, FOOD_COURT_NAME } from '@/shared/api';
import { getRelativeDate, parseReviewDate } from '@/shared/lib/date';
import { Loader } from '@/shared/ui';

import { getRecentReviewsAction } from './getRecentReviewsAction';
import ReviewActionMenu from './ReviewActionMenu';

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
  const { isAuthenticated } = useAuth();
  const foodCourt = review.restaurantType;
  const href = `/review/${FOOD_COURT_ID[foodCourt]}/${review.foodId}#review-${review.reviewId}`;
  const dateLabel = getRelativeDate(parseReviewDate(review.createdAt));
  const keywords = getReviewKeywordLabels({
    saltLevel: review.saltLevel,
    spicyLevel: review.spicyLevel,
    portionLevel: review.portionLevel,
    valueLevel: review.valueLevel,
  });

  return (
    <Link
      href={href}
      className='flex flex-col gap-3 rounded-2xl border border-grey-100 bg-white px-2.5 py-3.5 transition-colors hover:bg-grey-50 active:bg-grey-50'
    >
      <div className='flex items-center justify-between px-0.5'>
        <p className='text-base font-semibold text-grey-900'>{review.menuName}</p>
        {isAuthenticated && (
          <span
            onClick={e => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <ReviewActionMenu
              type={foodCourt}
              foodId={review.foodId}
              reviewId={review.reviewId}
              isMyReview={review.myReview}
            />
          </span>
        )}
      </div>
      <div className='flex items-center gap-1.5 px-0.5'>
        <div className='flex items-center gap-0.5'>
          <Star size={16} className='fill-primary-500 text-primary-500' />
          <span className='text-sm font-bold text-grey-900'>
            {review.rating.toFixed(1)}
          </span>
        </div>
        <span className='text-xs text-grey-500'>
          {FOOD_COURT_NAME[foodCourt]} · {maskName(review.memberName)} · {dateLabel}
        </span>
      </div>
      {keywords.length > 0 && (
        <ul className='flex flex-wrap gap-1.5 px-0.5'>
          {keywords.map(kw => (
            <li
              key={kw}
              className='rounded-full border border-grey-300 px-2.5 py-1 text-xs text-grey-900'
            >
              {kw}
            </li>
          ))}
        </ul>
      )}
      {review.content && (
        <>
          <hr className='border-grey-100' />
          <p className='whitespace-pre-wrap break-words text-sm leading-21 text-grey-900'>
            {review.content}
          </p>
        </>
      )}
    </Link>
  );
}

function maskName(name?: string): string {
  if (!name || name.length <= 1) return '기**';
  return name.charAt(0) + '**';
}
