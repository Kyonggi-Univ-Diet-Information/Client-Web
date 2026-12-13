'use client';

import {
  sectionErrorContainer,
  sectionErrorMessage,
  sectionErrorRetryButton,
} from './SectionErrorFallback.css';

export default function SectionErrorFallback({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className={sectionErrorContainer}>
      <p className={sectionErrorMessage}>불러오지 못했어요</p>
      <button onClick={reset} className={sectionErrorRetryButton}>
        다시 시도
      </button>
    </div>
  );
}
