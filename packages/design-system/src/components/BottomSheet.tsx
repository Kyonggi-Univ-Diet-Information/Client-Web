'use client';

import { motion, type PanInfo } from 'motion/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type MouseEvent as ReactMouseEvent, type ReactNode, useEffect } from 'react';

import {
  bottomSheetContainer,
  bottomSheetHandle,
  bottomSheetHandleBar,
  bottomSheetOverlay,
  bottomSheetPanel,
} from './BottomSheet.css';

export default function BottomSheet({
  children,
  href,
  onClose,
}: {
  children: ReactNode;
  href?: string;
  onClose?: () => void;
}) {
  const router = useRouter();

  const close = onClose ?? (() => router.back());

  useEffect(() => {
    const container = document.getElementById('page-container');
    if (!container) return;
    container.style.overflow = 'hidden';
    return () => {
      container.style.overflow = '';
    };
  }, []);

  const handleOverlayClick = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    close();
  };

  const handleDragEnd = (
    _: PointerEvent | MouseEvent | TouchEvent,
    info: PanInfo,
  ) => {
    if (info.offset.y > 80 || info.velocity.y > 500) {
      close();
    }
  };

  return (
    <div className={bottomSheetContainer}>
      {href ? (
        <Link
          href={href}
          onClick={handleOverlayClick}
          className={bottomSheetOverlay}
          aria-label='닫기'
        />
      ) : (
        <button
          type='button'
          onClick={close}
          className={bottomSheetOverlay}
          aria-label='닫기'
        />
      )}
      <motion.div
        drag='y'
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        onDragEnd={handleDragEnd}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className={bottomSheetPanel}
      >
        <div className={bottomSheetHandle}>
          <span className={bottomSheetHandleBar} />
        </div>
        {children}
      </motion.div>
    </div>
  );
}
