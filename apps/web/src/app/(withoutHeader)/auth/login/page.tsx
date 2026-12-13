'use client';

import Image from 'next/image';
import { Suspense } from 'react';

import LoginSection from '@/features/auth/ui/LoginSection';

import { POLICY_URL } from '@/shared/api';
import { ExternalLink } from '@/shared/ui';

import * as styles from './page.css';

function LoginContent() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <button
          type='button'
          onClick={() => window.history.back()}
          className={styles.backButton}
          aria-label='뒤로가기'
        >
          <Image
            src='/icons/icon-chevron-left.svg'
            alt=''
            width={28}
            height={28}
          />
        </button>
      </header>

      <section className={styles.logoSection}>
        <Image
          src='/images/logo-kibap.png'
          alt='기룡아 밥먹자 로고'
          width={82}
          height={82}
          priority
          className={styles.logoImage}
        />
        <h1 className={styles.title}>기룡아 밥먹자</h1>
      </section>

      <section className={styles.loginSection}>
        <div className={styles.dividerRow}>
          <Image src='/icons/line-divider.svg' alt='' width={120} height={1} />
          <p className={styles.dividerLabel}>로그인/회원가입</p>
          <Image src='/icons/line-divider.svg' alt='' width={120} height={1} />
        </div>

        <div className={styles.buttonArea}>
          <LoginSection />

          <p className={styles.policyText}>
            {'로그인 시  '}
            <ExternalLink
              href={POLICY_URL.PRIVACY_POLICY}
              className={styles.policyLink}
            >
              개인 정보 처리방침
            </ExternalLink>
            {' 및 '}
            <ExternalLink
              href={POLICY_URL.TERMS_OF_SERVICE}
              className={styles.policyLink}
            >
              이용약관
            </ExternalLink>
            에 동의합니다.
          </p>
        </div>
      </section>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div>로딩 중...</div>}>
      <LoginContent />
    </Suspense>
  );
}
