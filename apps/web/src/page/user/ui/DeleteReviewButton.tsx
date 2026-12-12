'use client';

import { useState, useTransition } from 'react';
import { useSWRConfig } from 'swr';

import { Dialog } from '@kiryong/design-system';

import { removeReview } from '@/features/review/api/removeReview';

import type { FoodCourt } from '@/shared/api';
import { memberKeys } from '@/shared/lib/queryKey';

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
        mutate(memberKeys.reviews(0));
      }
      setOpen(false);
    });
  };

  return (
    <>
      <button
        type='button'
        onClick={() => setOpen(true)}
        className='rounded-full bg-grey-100 px-2.5 py-1 text-body-sm leading-18 text-grey-500'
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
