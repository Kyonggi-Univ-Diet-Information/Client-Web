'use client';

import { Button, Modal } from '@kiryong/design-system';
import type { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { useEffect, useState } from 'react';

import { fetchRevokeReason } from '@/features/user/api/fetchRevokeReason';

import { choiceLoading, choiceOption, choiceSpinner } from '@/shared/styles';

import * as styles from './UserRevokeModal.css';

interface UserRevokeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reasonType: string) => void;
  isLoading?: boolean;
  refresh: () => void;
  router: AppRouterInstance;
  selectedReasonType: string;
  setSelectedReasonType: (type: string) => void;
}

interface RevokeReason {
  type: string;
  description: string;
}

export default function UserRevokeModal({
  isOpen,
  onClose,
  onConfirm,
  isLoading,
  selectedReasonType,
  setSelectedReasonType,
}: UserRevokeModalProps) {
  const [step, setStep] = useState<'reason' | 'confirm'>('reason');
  const [reasons, setReasons] = useState<RevokeReason[]>([]);

  useEffect(() => {
    if (isOpen) {
      fetchRevokeReason().then(res => {
        setReasons(res.result);
      });
    }
    setStep('reason');
    setSelectedReasonType('');
  }, [isOpen, setSelectedReasonType]);

  if (!isOpen) return null;

  const handleNextStep = () => {
    if (selectedReasonType) {
      setStep('confirm');
    }
  };

  const handleBackStep = () => {
    setStep('reason');
  };

  const handleConfirm = () => {
    onConfirm(selectedReasonType);
  };

  return (
    <Modal href='/user'>
      <Modal.Header
        title={step === 'reason' ? '탈퇴 사유 선택' : '회원 탈퇴'}
      />
      <div className={styles.body}>
        {step === 'reason' ? (
          <UserRevokeReasonStep
            reasons={reasons}
            selectedReasonType={selectedReasonType}
            setSelectedReasonType={setSelectedReasonType}
          />
        ) : (
          <UserRevokeConfirmStep />
        )}
      </div>
      <Modal.Footer>
        <div className={styles.actions}>
          <Button
            variant='outline'
            className={styles.actionButton}
            onClick={step === 'reason' ? onClose : handleBackStep}
            disabled={isLoading}
          >
            {step === 'reason' ? '취소' : '이전'}
          </Button>
          {step === 'reason' ? (
            <Button
              variant='primary'
              className={styles.actionButton}
              onClick={handleNextStep}
              disabled={!selectedReasonType || isLoading}
            >
              다음
            </Button>
          ) : (
            <Button
              variant='primary'
              className={styles.revokeButton}
              onClick={handleConfirm}
              disabled={isLoading}
            >
              {isLoading ? '처리 중...' : '탈퇴하기'}
            </Button>
          )}
        </div>
      </Modal.Footer>
    </Modal>
  );
}

interface UserRevokeReasonStepProps {
  reasons: RevokeReason[];
  selectedReasonType: string;
  setSelectedReasonType: (type: string) => void;
}

function UserRevokeReasonStep({
  reasons,
  selectedReasonType,
  setSelectedReasonType,
}: UserRevokeReasonStepProps) {
  return (
    <>
      <p className={styles.description}>
        탈퇴하시는 이유를 알려주시면 서비스 개선에 큰 도움이 됩니다.
      </p>
      <div className={styles.reasons}>
        {reasons.length > 0 ? (
          reasons
            .filter(reason => reason.type !== 'ETC')
            .map(reason => (
              <button
                key={reason.type}
                onClick={() => setSelectedReasonType(reason.type)}
                className={
                  choiceOption[
                    selectedReasonType === reason.type ? 'selected' : 'default'
                  ]
                }
              >
                {reason.description}
              </button>
            ))
        ) : (
          <div className={choiceLoading}>
            <div className={choiceSpinner} />
          </div>
        )}
      </div>
    </>
  );
}

function UserRevokeConfirmStep() {
  return (
    <div className={styles.confirm}>
      <div className={styles.warningBox}>
        <p className={styles.warningTitle}>
          잠깐만요! 탈퇴하면 정보가 사라져요
        </p>
        <ul className={styles.warningList}>
          <li>작성하신 모든 리뷰가 삭제됩니다.</li>
          <li>좋아요한 리뷰 목록이 초기화됩니다.</li>
          <li>계정 정보는 즉시 파기되며 복구할 수 없습니다.</li>
        </ul>
      </div>
      <p className={styles.confirmText}>정말로 탈퇴하시겠습니까?</p>
    </div>
  );
}
