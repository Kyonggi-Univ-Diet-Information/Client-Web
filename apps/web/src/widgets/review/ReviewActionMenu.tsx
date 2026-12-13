'use client';

import { BottomSheet, Dialog, Modal } from '@kiryong/design-system';
import { AlertCircle, Ban, MoreVertical, Trash2Icon } from 'lucide-react';
import { useState } from 'react';

import { useReviewAction } from '@/features/review/model/useReviewAction';

import type { ReportReason } from '@/entities/review/api/api.type';

import { type FoodCourt } from '@/shared/api';
import { cn } from '@/shared/lib';
import { choiceLoading, choiceOption, choiceSpinner } from '@/shared/styles';

import * as styles from './ReviewActionMenu.css';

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
        className={styles.trigger}
        aria-label='더보기'
      >
        <MoreVertical className={styles.triggerIcon} />
      </button>

      {showBottomSheet && (
        <BottomSheet onClose={() => setShowBottomSheet(false)}>
          <div className={styles.sheet}>
            {isMyReview ? (
              <button
                type='button'
                onClick={() => handleItemClick('delete')}
                className={styles.actionSingle}
              >
                <Trash2Icon className={styles.dangerIcon} />
                <span className={styles.dangerLabel}>삭제하기</span>
              </button>
            ) : (
              <>
                <button
                  type='button'
                  onClick={() => handleItemClick('block')}
                  className={styles.actionTop}
                >
                  <Ban className={styles.defaultIcon} />
                  <span className={styles.defaultLabel}>사용자 차단하기</span>
                </button>
                <button
                  type='button'
                  onClick={() => handleItemClick('report')}
                  className={styles.actionBottom}
                >
                  <AlertCircle className={styles.reportIcon} />
                  <span className={styles.dangerLabel}>신고하기</span>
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
      <div className={choiceLoading}>
        <div className={choiceSpinner} />
      </div>
    );
  }

  return (
    <div className={styles.reasons}>
      {reasons
        .filter(reason => reason.type !== 'ETC')
        .map(reason => (
          <button
            key={reason.type}
            onClick={() => onSelectReason(reason.type)}
            disabled={pending}
            className={cn(
              choiceOption[
                selectedReason === reason.type ? 'selected' : 'default'
              ],
              pending && styles.reasonPending,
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
    <div className={styles.footer}>
      <button
        onClick={onClose}
        className={styles.cancelButton}
        disabled={pending}
      >
        취소
      </button>
      <button
        onClick={onConfirm}
        className={styles.reportButton}
        disabled={pending || disabled}
      >
        {pending ? '처리 중...' : '신고하기'}
      </button>
    </div>
  );
}
