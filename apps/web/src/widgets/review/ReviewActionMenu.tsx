'use client';

import { BottomSheet, Dialog, Modal } from '@kiryong/design-system';
import { AlertCircle, Ban, MoreVertical, Trash2Icon } from 'lucide-react';
import { useState } from 'react';

import { useReviewAction } from '@/features/review/model/useReviewAction';

import type { ReportReason } from '@/entities/review/api/api.type';

import { type FoodCourt } from '@/shared/api';
import { cn } from '@/shared/lib';

interface ReviewActionMenuProps {
  type: FoodCourt;
  foodId: number;
  reviewId: number;
  isMyReview: boolean;
}

interface ReviewReportDialogProps {
  reportReasons: ReportReason[];
  selectedReason: string;
  pending: boolean;
  onSelectReason: (reason: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}

export default function ReviewActionMenu({
  type,
  foodId,
  reviewId,
  isMyReview,
}: ReviewActionMenuProps) {
  const [showBottomSheet, setShowBottomSheet] = useState(false);

  const {
    pending,
    confirmAction,
    showReportDialog,
    reportReasons,
    selectedReason,
    setSelectedReason,
    handleAction,
    handleConfirm,
    handleCloseConfirm,
    handleReport,
    handleCloseReportDialog,
  } = useReviewAction({ type, foodId, reviewId, isMyReview });

  const handleItemClick = (value: string) => {
    setShowBottomSheet(false);
    handleAction(value);
  };

  return (
    <>
      <button
        type='button'
        onClick={() => setShowBottomSheet(true)}
        disabled={pending}
        className='flex items-center justify-center p-0.5 active:scale-95'
        aria-label='더보기'
      >
        <MoreVertical className='size-5 text-grey-400' />
      </button>

      {showBottomSheet && (
        <BottomSheet onClose={() => setShowBottomSheet(false)}>
          <div className='flex flex-col px-5 py-4'>
            {isMyReview ? (
              <button
                type='button'
                onClick={() => handleItemClick('delete')}
                className='flex items-center gap-2.5 rounded-2xl bg-grey-100 px-5 py-4'
              >
                <Trash2Icon className='size-5 text-danger' />
                {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
                <span className='text-lg leading-7 tracking-[-0.48px] text-danger'>
                  삭제하기
                </span>
              </button>
            ) : (
              <>
                <button
                  type='button'
                  onClick={() => handleItemClick('block')}
                  className='flex items-center gap-2.5 rounded-tl-2xl rounded-tr-2xl bg-grey-100 px-5 py-4'
                >
                  <Ban className='size-5 text-grey-900' />
                  {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
                  <span className='text-lg leading-7 tracking-[-0.48px] text-grey-900'>
                    사용자 차단하기
                  </span>
                </button>
                <button
                  type='button'
                  onClick={() => handleItemClick('report')}
                  className='flex items-center gap-2.5 rounded-bl-2xl rounded-br-2xl bg-grey-100 px-5 py-4'
                >
                  <AlertCircle className='size-5.5 text-danger' />
                  {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
                  <span className='text-lg leading-7 tracking-[-0.48px] text-danger'>
                    신고하기
                  </span>
                </button>
              </>
            )}
          </div>
        </BottomSheet>
      )}

      <Dialog
        open={confirmAction === 'delete'}
        title='리뷰 삭제'
        description='리뷰를 삭제하시겠습니까?'
        confirmText='삭제'
        pending={pending}
        onClose={handleCloseConfirm}
        onConfirm={handleConfirm}
      />

      <Dialog
        open={confirmAction === 'block'}
        title='사용자 차단'
        description='이 사용자를 차단하시겠습니까? 차단한 사용자의 게시물은 더 이상 표시되지 않으며, 차단 해제는 불가능합니다.'
        confirmText='차단'
        pending={pending}
        onClose={handleCloseConfirm}
        onConfirm={handleConfirm}
      />

      {showReportDialog && (
        <ReviewReportDialog
          reportReasons={reportReasons}
          selectedReason={selectedReason}
          pending={pending}
          onSelectReason={setSelectedReason}
          onClose={handleCloseReportDialog}
          onConfirm={handleReport}
        />
      )}
    </>
  );
}

function ReviewReportDialog({
  reportReasons,
  selectedReason,
  pending,
  onSelectReason,
  onClose,
  onConfirm,
}: ReviewReportDialogProps) {
  return (
    <Modal onClose={onClose} closeDisabled={pending}>
      <Modal.Header title='리뷰 신고' subtitle='신고 사유를 선택해주세요' />
      <ReviewReportReasonList
        reasons={reportReasons}
        selectedReason={selectedReason}
        pending={pending}
        onSelectReason={onSelectReason}
      />
      <Modal.Footer>
        <ReviewReportDialogFooter
          pending={pending}
          disabled={!selectedReason}
          onClose={onClose}
          onConfirm={onConfirm}
        />
      </Modal.Footer>
    </Modal>
  );
}

interface ReviewReportReasonListProps {
  reasons: ReportReason[];
  selectedReason: string;
  pending: boolean;
  onSelectReason: (reason: string) => void;
}

function ReviewReportReasonList({
  reasons,
  selectedReason,
  pending,
  onSelectReason,
}: ReviewReportReasonListProps) {
  if (reasons.length === 0) {
    return (
      <div className='flex h-40 items-center justify-center'>
        <div className='border-t-primary-500 size-6 animate-spin rounded-full border-2 border-grey-200' />
      </div>
    );
  }

  return (
    // eslint-disable-next-line tailwindcss/no-arbitrary-value
    <div className='flex max-h-[300px] flex-col gap-2 overflow-y-auto'>
      {reasons
        .filter(reason => reason.type !== 'ETC')
        .map(reason => (
          <button
            key={reason.type}
            onClick={() => onSelectReason(reason.type)}
            disabled={pending}
            className={cn(
      // eslint-disable-next-line tailwindcss/no-arbitrary-value
      'w-full rounded-xl border p-4 text-left text-sm transition-all active:scale-[0.98]',
              selectedReason === reason.type
                ? 'border-primary-500 bg-primary-500/5 text-primary-500 font-semibold'
                : 'border-grey-100 bg-grey-50 text-grey-600 hover:bg-grey-100',
              pending && 'opacity-50',
            )}
          >
            {reason.description}
          </button>
        ))}
    </div>
  );
}

interface ReviewReportDialogFooterProps {
  pending: boolean;
  disabled: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

function ReviewReportDialogFooter({
  pending,
  disabled,
  onClose,
  onConfirm,
}: ReviewReportDialogFooterProps) {
  return (
    <div className='flex justify-end gap-2'>
      <button
        onClick={onClose}
        className='rounded-xl px-4 py-2 text-sm font-medium text-grey-700 hover:bg-grey-100 disabled:opacity-50'
        disabled={pending}
      >
        취소
      </button>
      <button
        onClick={onConfirm}
        className='rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600 disabled:opacity-50'
        disabled={pending || disabled}
      >
        {pending ? '처리 중...' : '신고하기'}
      </button>
    </div>
  );
}
