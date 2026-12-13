import { Button } from '@kiryong/design-system';
import Image from 'next/image';
import { useEffect, useState, type ReactNode } from 'react';

import { useKakaoSDK } from '@/features/auth/model/useKakaoSDK';
import { useSocialLogin } from '@/features/auth/model/useSocialLogin';

import { cn, isAndroid, isInApp, isIos } from '@/shared/lib';

import * as styles from './LoginSection.css';

interface Providers {
  apple: boolean;
  google: boolean;
}

const useAvailableProviders = () => {
  const [providers, setProviders] = useState<Providers>({
    apple: false,
    google: false,
  });

  useEffect(() => {
    const inApp = isInApp();
    setProviders({
      apple: inApp && isIos(),
      google: inApp && isAndroid(),
    });
  }, []);

  return providers;
};

export default function LoginSection() {
  useKakaoSDK();
  const providers = useAvailableProviders();

  return (
    <div className={styles.container}>
      <KakaoLoginButtonL />
      {providers.apple && <AppleLoginButtonL />}
      {providers.google && <GoogleLoginButtonL />}
    </div>
  );
}

function LoginButtonL({
  icon,
  className,
  children,
  onClick,
}: {
  icon: ReactNode;
  className: string;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <Button onClick={onClick} className={cn(styles.loginButton, className)}>
      {icon}
      {children}
    </Button>
  );
}

function KakaoLoginButtonL() {
  const { login } = useSocialLogin({ provider: 'kakao' });

  return (
    <LoginButtonL
      onClick={login}
      className={styles.kakao}
      icon={
        <Image src='/icons/icon-kakao-talk.svg' alt='' width={20} height={20} />
      }
    >
      카카오로 시작하기
    </LoginButtonL>
  );
}

function AppleLoginButtonL() {
  const { login } = useSocialLogin({ provider: 'apple' });

  return (
    <LoginButtonL
      onClick={login}
      className={styles.apple}
      icon={
        <Image
          src='/icons/icon-apple.svg'
          alt=''
          width={28}
          height={28}
          className={styles.appleIcon}
        />
      }
    >
      Apple로 시작하기
    </LoginButtonL>
  );
}

function GoogleLoginButtonL() {
  const { login } = useSocialLogin({ provider: 'google' });

  return (
    <LoginButtonL
      onClick={login}
      className={styles.google}
      icon={
        <Image
          src='/icons/icon-google-logo.svg'
          alt=''
          width={20}
          height={20}
        />
      }
    >
      구글로 시작하기
    </LoginButtonL>
  );
}
