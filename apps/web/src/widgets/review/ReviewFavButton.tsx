'use client';

import { Button, Dialog, snackbar } from '@kiryong/design-system';
import { motion } from 'motion/react';
import { useOptimistic, useState, useTransition } from 'react';
import { useSWRConfig } from 'swr';

import { removeReviewFav } from '@/features/review/api/removeReviewFav';
import { submitReviewFav } from '@/features/review/api/submitReviewFav';

import { type FoodCourt } from '@/shared/api';
import { cn } from '@/shared/lib';
import { trackEvent } from '@/shared/lib/ga4';
import { createMutateMatcher, reviewKeys } from '@/shared/lib/queryKey';
import type { GA4ReviewLocation } from '@/shared/types/ga4';

import LikeFilledIcon from '../../../public/icons/icon-like-filled.svg';
import LikeIcon from '../../../public/icons/icon-like.svg';

interface ReviewLikeButtonProps {
  type: FoodCourt;
  reviewId: number;
  reviewRating: number;
  initialIsLiked: boolean;
  likedCount: number;
  isAuthenticated: boolean;
  location?: GA4ReviewLocation;
}

export default function ReviewLikeButton({
  type,
  reviewId,
  reviewRating,
  initialIsLiked,
  likedCount,
  isAuthenticated,
  location,
}: ReviewLikeButtonProps) {
  const { mutate } = useSWRConfig();
  const [isPending, startTransition] = useTransition();
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [optimisticState, addOptimistic] = useOptimistic(
    { isLiked: initialIsLiked, likedCount },
    (_, newState: { isLiked: boolean; likedCount: number }) => newState,
  );

  const handleLikeToggle = async () => {
    if (!isAuthenticated) {
      setShowLoginDialog(true);
      return;
    }
    if (isPending) return;

    const { isLiked, likedCount: currentCount } = optimisticState;
    const nextLiked = !isLiked;
    const nextCount = nextLiked
      ? currentCount + 1
      : Math.max(0, currentCount - 1);

    startTransition(async () => {
      addOptimistic({ isLiked: nextLiked, likedCount: nextCount });

      try {
        if (isLiked) {
          await removeReviewFav(reviewId, type);
          trackEvent('review_unlike', {
            review_id: String(reviewId),
            review_rating: reviewRating,
          });
        } else {
          await submitReviewFav(reviewId, type);
          trackEvent('review_helpful_click', {
            review_location: location,
            review_id: String(reviewId),
            review_rating: reviewRating,
          });
        }
        mutate(createMutateMatcher(reviewKeys.all()));
      } catch (error) {
        trackEvent('review_like_error', {
          error_message: '좋아요 등록에 실패했어요',
        });
        snackbar.error(
          '좋아요 등록에 실패했어요! 계속 문제가 발생할 경우 관리자에게 문의해 주세요!',
        );
        console.error(error);
      }
    });
  };

  return (
    <>
      <Button
        variant='ghost'
        size='sm'
        onClick={handleLikeToggle}
        className='border-grey-200 hover:bg-grey-50 gap-0.75 rounded-md border bg-white px-2.5 transition-all active:scale-95'
      >
        <motion.div
          animate={
            optimisticState.isLiked ? { scale: [1, 1.4, 1] } : { scale: 1 }
          }
          transition={{ duration: 0.4, ease: [0.175, 0.885, 0.32, 1.275] }}
        >
          {optimisticState.isLiked ? <LikeFilledIcon /> : <LikeIcon />}
        </motion.div>
        <span
          className={cn(
            'text-body-sm font-medium',
            optimisticState.isLiked ? 'text-grey-900' : 'text-grey-500',
          )}
        >
          도움돼요
        </span>
        <span className='text-body-sm text-grey-900 font-medium tabular-nums'>
          {optimisticState.likedCount}
        </span>
      </Button>

      <Dialog
        open={showLoginDialog}
        title='로그인이 필요해요'
        description='로그인 후 도움 여부를 표시할 수 있어요!'
        confirmText='로그인하기'
        onClose={() => setShowLoginDialog(false)}
        onConfirm={() => {
          window.location.href = `/auth/login?returnUrl=${encodeURIComponent(window.location.href)}`;
        }}
      />
    </>
  );
}
