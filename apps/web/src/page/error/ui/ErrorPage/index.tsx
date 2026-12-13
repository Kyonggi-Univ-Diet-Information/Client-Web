'use client';

import { Button } from '@kiryong/design-system';
import { useEffect } from 'react';

import * as styles from './index.css';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global error caught:', error);
  }, [error]);

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>예상치 못한 오류가 발생했어요</h2>
        <p className={styles.description}>
          일시적인 문제가 발생했어요! 잠시 후에 다시 시도해주세요.
        </p>
        <details className={styles.details}>
          <summary className={styles.summary}>에러 세부사항 보기</summary>
          <div className={styles.stackBox}>
            <pre className={styles.stack}>
              {error.message}
              {error.stack && `\n\nStack trace:\n${error.stack}`}
            </pre>
          </div>
        </details>
        <div className={styles.actions}>
          <Button onClick={reset} className={styles.retryButton}>
            다시 시도
          </Button>
          <Button
            onClick={() => (window.location.href = '/')}
            className={styles.homeButton}
          >
            홈으로 이동
          </Button>
        </div>
      </div>
    </div>
  );
}
