'use client';

import { useRouter } from 'next/navigation';

import * as styles from './ReviewWriteHeader.css';
import BackIcon from '../../../public/icons/icon-back.svg';

export default function ReviewWriteHeader() {
  const router = useRouter();

  return (
    <header className={styles.header}>
      <button
        type='button'
        onClick={() => router.back()}
        className={styles.backButton}
        aria-label='뒤로가기'
      >
        <BackIcon />
      </button>
      <h1 className={styles.title}>리뷰 작성</h1>
    </header>
  );
}
