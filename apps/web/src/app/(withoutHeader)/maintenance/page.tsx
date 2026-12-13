import Link from 'next/link';

import { INQUIRY_URL } from '@/shared/api';

import * as styles from './page.css';

export default function MaintenancePage() {
  return (
    <div className={styles.container}>
      <div className={styles.emoji}>🍽️</div>
      <h1 className={styles.title}>잠시 쉬어가는 중이에요</h1>
      <p className={styles.descriptionSpaced}>
        방학 기간 동안 서비스 점검 중입니다.
      </p>
      <p className={styles.description}>
        새학기와 함께 더 나은 모습으로 돌아올게요!
      </p>
      <div className={styles.inquiryBox}>
        <p className={styles.inquiryLabel}>
          문의사항이 있으시면 아래로 연락해주세요
        </p>
        <p className={styles.inquiryLink}>
          <Link href={INQUIRY_URL} target='_blank'>
            {INQUIRY_URL}
          </Link>
        </p>
      </div>
    </div>
  );
}
