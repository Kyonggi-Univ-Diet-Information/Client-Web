'use client';

import { useCallback, useEffect, useRef } from 'react';
import useSWRInfinite from 'swr/infinite';

import type { ReviewSort } from '@/entities/review/api/api.type';
import {
  PagedReviewResponse,
  reviewsFetcher,
} from '@/entities/review/api/reviewFetcher';

import { type FoodCourt } from '@/shared/api';
import { reviewKeys } from '@/shared/lib';
import { Loader } from '@/shared/ui';

import * as styles from './index.css';
import ReviewItem from '../ReviewItem';

interface ReviewInfiniteListProps {
  type: FoodCourt;
  foodId: number;
  initialData: PagedReviewResponse;
  sort?: ReviewSort;
  hasImage?: boolean;
}

export default function ReviewInfiniteList({
  type,
  foodId,
  initialData,
  sort,
  hasImage,
}: ReviewInfiniteListProps) {
  const getKey = (
    pageIndex: number,
    previousPageData: PagedReviewResponse | null,
  ) => {
    if (previousPageData && previousPageData.last) return null;
    return reviewKeys.paged(type, foodId, pageIndex, sort, hasImage);
  };

  const { data, size, setSize, isValidating, mutate } =
    useSWRInfinite<PagedReviewResponse>(getKey, reviewsFetcher, {
      fallbackData: [initialData],
      revalidateFirstPage: true,
      revalidateOnMount: true,
      revalidateOnFocus: false,
      dedupingInterval: 0,
    });

  useEffect(() => {
    mutate([initialData], { revalidate: false });
  }, [initialData, mutate]);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const bestReviews = !sort ? (data?.[0]?.bestReviews ?? []) : [];
  const bestReviewIds = new Set(bestReviews.map(r => r.id));
  const reviews = data
    ? data.flatMap(page => page.content).filter(r => !bestReviewIds.has(r.id))
    : [];
  const isEmpty = bestReviews.length === 0 && (data?.[0]?.content.length === 0);
  const isLast = data ? data[data.length - 1].last : false;
  const isLoadingMore = isValidating && size > 1;

  const observerRef = useRef<HTMLDivElement>(null);

  const fetchMoreReviews = useCallback(() => {
    if (isValidating || isLast) return;
    setSize(size + 1);
  }, [isValidating, isLast, setSize, size]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !isLast && !isValidating) {
          fetchMoreReviews();
        }
      },
      { threshold: 0, rootMargin: '200px' },
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [isLast, isValidating, fetchMoreReviews]);

  return (
    <div className={styles.column}>
      <div className={styles.column}>
        {bestReviews.map(review => (
          <ReviewItem
            key={`best-${review.id}`}
            type={type}
            foodId={foodId}
            {...review}
            isBest
            isAuthenticated={data?.[0]?.isAuthenticated ?? false}
            location='review_list'
          />
        ))}
        {reviews.map(review => (
          <ReviewItem
            key={review.id}
            type={type}
            foodId={foodId}
            {...review}
            isBest={review.bestReview ?? false}
            isAuthenticated={data?.[0]?.isAuthenticated ?? false}
            location='review_list'
          />
        ))}
      </div>

      {!isLast && !isEmpty && (
        <div ref={observerRef} className={styles.observer}>
          {isLoadingMore && <Loader />}
        </div>
      )}
    </div>
  );
}
