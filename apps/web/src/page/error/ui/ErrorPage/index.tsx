'use client';

import { Button } from '@kiryong/design-system';
import Link from 'next/link';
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
    console.error(error);
  }, [error]);

  return (
    <div className={styles.container}>
      <span className={styles.emoji} aria-hidden>
        🥲
      </span>
      <h1 className={styles.title}>잠시 문제가 생겼어요</h1>
      <p className={styles.description}>
        일시적인 오류일 수 있어요.
        <br />
        잠시 후 다시 시도해주세요.
      </p>
      <div className={styles.actions}>
        <Button size='lg' className={styles.button} onClick={reset}>
          다시 시도
        </Button>
        <Button
          asChild
          variant='outline'
          size='lg'
          className={styles.button}
        >
          <Link href='/'>홈으로</Link>
        </Button>
      </div>
      {error.digest && (
        <p className={styles.digest}>오류 코드 {error.digest}</p>
      )}
    </div>
  );
}
