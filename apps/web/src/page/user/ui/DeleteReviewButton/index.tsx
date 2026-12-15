'use client';

import { Dialog } from '@kiryong/design-system';
import { useState, useTransition } from 'react';
import { useSWRConfig } from 'swr';

import { removeReview } from '@/features/review/api/removeReview';
import { createReviewDeleteMatcher } from '@/features/review/model/reviewDeleteMatcher';

import type { FoodCourt } from '@/shared/api';

import * as styles from './index.css';

interface DeleteReviewButtonProps {
  reviewId: number;
  foodId: number;
  restaurantType: FoodCourt;
}

export default function DeleteReviewButton({
  reviewId,
  foodId,
  restaurantType,
}: DeleteReviewButtonProps) {
  const { mutate } = useSWRConfig();
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);

  const handleConfirm = () => {
    startTransition(async () => {
      const result = await removeReview(reviewId, foodId, restaurantType);
      if (result.success) {
        mutate(createReviewDeleteMatcher(restaurantType, foodId));
      }
      setOpen(false);
    });
  };

  return (
    <>
      <button
        type='button'
        onClick={() => setOpen(true)}
        className={styles.button}
      >
        삭제
      </button>
      <Dialog
        open={open}
        title='리뷰 삭제'
        description='삭제된 리뷰는 복구할 수 없어요.'
        confirmText='삭제하기'
        onClose={() => setOpen(false)}
        onConfirm={handleConfirm}
        pending={isPending}
      />
    </>
  );
}
