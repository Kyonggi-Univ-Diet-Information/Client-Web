'use client';

import { Button } from '@kiryong/design-system';
import { motion } from 'motion/react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

import { useSocialCode } from '@/features/auth/model/useSocialCode';

import { cn } from '@/shared/lib';
import { AuthCard, AuthPageWrapper, Loader } from '@/shared/ui';

import * as styles from './page.css';

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <main className={styles.fallbackMain}>
          <Loader />
        </main>
      }
    >
      <AuthContent />
    </Suspense>
  );
}

function AuthContent() {
  const searchParams = useSearchParams();
  const hasCode = searchParams.get('code');
  const { error } = useSocialCode();

  return (
    <AuthPageWrapper showTopGradient={false}>
      <AuthCard>
        <div className={styles.content}>
          <Logo />
          {!hasCode ? (
            <InvalidAccessView />
          ) : error ? (
            <LoginErrorView />
          ) : (
            <LoadingView />
          )}
        </div>
      </AuthCard>
    </AuthPageWrapper>
  );
}

function InvalidAccessView() {
  return (
    <div className={styles.messageView}>
      <div>
        <h1 className={styles.heading}>잘못된 접근</h1>
        <p className={styles.message}>
          요청하신 페이지를 찾을 수 없거나
          <br />
          잘못된 접근입니다.
        </p>
      </div>
      <Link href='/' className={styles.fullWidth}>
        <Button variant='outline' size='lg' className={styles.homeButton}>
          홈으로 돌아가기
        </Button>
      </Link>
    </div>
  );
}

function LoginErrorView() {
  return (
    <div className={styles.messageView}>
      <div>
        <h1 className={styles.heading}>로그인 실패</h1>
        <p className={styles.message}>
          로그인 처리 중 문제가 발생했습니다.
          <br />
          잠시 후 다시 시도해 주세요.
        </p>
      </div>
      <Link href='/' className={styles.fullWidth}>
        <Button
          variant='primary'
          size='lg'
          className={cn(styles.homeButton, styles.homeButtonShadow)}
        >
          홈으로 돌아가기
        </Button>
      </Link>
    </div>
  );
}

function LoadingView() {
  return (
    <div className={styles.loadingView}>
      <Loader />
      <p className={styles.loadingText}>로그인 처리 중입니다...</p>
    </div>
  );
}

function Logo() {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={styles.logo}
    >
      <span className={styles.logoText}>기밥</span>
    </motion.div>
  );
}
