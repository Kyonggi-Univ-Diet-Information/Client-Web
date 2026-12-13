import Link from 'next/link';
import type { ReactNode } from 'react';

import {
  modalCloseButton,
  modalCloseLink,
  modalContainer,
  modalFooterEl,
  modalHeaderEl,
  modalHeaderSubtitle,
  modalHeaderTitle,
  modalOverlay,
  modalOverlayLink,
  modalPanel,
  modalPanelContent,
} from './Modal.css';

export default function Modal({
  children,
  href,
  onClose,
  closeDisabled,
}: {
  children: ReactNode;
  href?: string;
  onClose?: () => void;
  closeDisabled?: boolean;
}) {
  const useCallbackClose = typeof onClose === 'function';

  return (
    <div className={modalContainer}>
      {useCallbackClose ? (
        <button
          type='button'
          onClick={onClose}
          disabled={closeDisabled}
          className={modalOverlay}
          aria-label='닫기'
        />
      ) : (
        <Link
          className={modalOverlayLink}
          href={href ?? '/'}
          replace
        />
      )}

      <div className={modalPanel}>
        {useCallbackClose ? (
          <button
            type='button'
            onClick={onClose}
            disabled={closeDisabled}
            className={modalCloseButton}
            aria-label='닫기'
          >
            ✕
          </button>
        ) : (
          <Link
            href={href ?? '/'}
            replace
            className={modalCloseLink}
          >
            ✕
          </Link>
        )}

        <div className={modalPanelContent}>{children}</div>
      </div>
    </div>
  );
}

function ModalHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <p className={modalHeaderEl}>
      <span className={modalHeaderTitle}>{title}</span>
      {subtitle && <span className={modalHeaderSubtitle}>{subtitle}</span>}
    </p>
  );
}

function ModalFooter({ children }: { children: ReactNode }) {
  return <div className={modalFooterEl}>{children}</div>;
}

Modal.Header = ModalHeader;
Modal.Footer = ModalFooter;
