'use client';

import { useEffect } from 'react';

import {
  dialogActions,
  dialogCancelButton,
  dialogConfirmButton,
  dialogContainer,
  dialogDescription,
  dialogOverlay,
  dialogPanel,
  dialogTextGroup,
  dialogTitle,
} from './Dialog.css';

interface DialogProps {
  open: boolean;
  title: string;
  description?: string;
  cancelText?: string;
  confirmText: string;
  onClose: () => void;
  onConfirm: () => void;
  pending?: boolean;
}

export default function Dialog({
  open,
  title,
  description,
  cancelText = '취소',
  confirmText,
  onClose,
  onConfirm,
  pending = false,
}: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !pending) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, pending, onClose]);

  if (!open) return null;

  return (
    <div className={dialogContainer}>
      <button
        type='button'
        aria-label='닫기'
        onClick={onClose}
        disabled={pending}
        className={dialogOverlay}
      />
      <div
        role='alertdialog'
        aria-modal='true'
        aria-labelledby='dialog-title'
        aria-describedby={description ? 'dialog-description' : undefined}
        className={dialogPanel}
      >
        <div className={dialogTextGroup}>
          <h2 id='dialog-title' className={dialogTitle}>
            {title}
          </h2>
          {description && (
            <p id='dialog-description' className={dialogDescription}>
              {description}
            </p>
          )}
        </div>
        <div className={dialogActions}>
          <button
            type='button'
            onClick={onClose}
            disabled={pending}
            className={dialogCancelButton}
          >
            {cancelText}
          </button>
          <button
            type='button'
            onClick={onConfirm}
            disabled={pending}
            className={dialogConfirmButton}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
