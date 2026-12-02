'use client';

import { Dialog, snackbar } from '@kiryong/design-system';
import { Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useTransition } from 'react';

import { toggleMenuFavorite } from '@/features/campus/api/toggleMenuFavorite';

import { type FoodCourt } from '@/shared/api';

import HeartFilledIcon from '../../../public/icons/icon-heart-filled.svg';

interface MenuFavButtonProps {
  type: FoodCourt;
  foodId: number;
  initialIsFaved: boolean;
  isAuthenticated: boolean;
}

export default function MenuFavButton({
  type,
  foodId,
  initialIsFaved,
  isAuthenticated,
}: MenuFavButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [isFaved, setIsFaved] = useState(initialIsFaved);

  const handleToggle = () => {
    if (!isAuthenticated) {
      setShowLoginDialog(true);
      return;
    }
    if (isPending) return;

    const nextFaved = !isFaved;
    setIsFaved(nextFaved);

    startTransition(async () => {
      const result = await toggleMenuFavorite(type, foodId);
      if (!result.success) {
        setIsFaved(!nextFaved);
        snackbar.error(
          '찜 처리에 실패했어요! 계속 문제가 발생할 경우 관리자에게 문의해 주세요!',
        );
      }
    });
  };

  return (
    <>
      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <div className='fixed right-4 top-0 z-[51] pt-safe'>
        <div className='flex h-16 items-center'>
          <button
            type='button'
            onClick={handleToggle}
            className='p-1 transition-transform active:scale-90'
            aria-label={isFaved ? '찜 취소' : '찜 하기'}
          >
            <motion.div
              animate={isFaved ? { scale: [1, 1.4, 1] } : { scale: 1 }}
              transition={{ duration: 0.4, ease: [0.175, 0.885, 0.32, 1.275] }}
            >
              {isFaved ? (
                <HeartFilledIcon />
              ) : (
                <Heart size={24} className='text-grey-400' />
              )}
            </motion.div>
          </button>
        </div>
      </div>

      <Dialog
        open={showLoginDialog}
        title='로그인이 필요해요'
        description='로그인 후 찜하기를 사용할 수 있어요!'
        confirmText='로그인하기'
        onClose={() => setShowLoginDialog(false)}
        onConfirm={() => {
          window.location.href = `/auth/login?returnUrl=${encodeURIComponent(window.location.href)}`;
        }}
      />
    </>
  );
}
