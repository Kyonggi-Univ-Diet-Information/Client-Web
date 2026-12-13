'use client';

import { Dialog, snackbar } from '@kiryong/design-system';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type ReactNode, useState } from 'react';

import { logout } from '@/features/auth/model/logout';
import { useAuth } from '@/features/auth/model/useIsAuthenticated';
import { submitRevokeReason } from '@/features/user/api/submitRevokeReason';
import { submitUserRevoke } from '@/features/user/api/submitUserRevoke';

import { fetchUserProvider } from '@/entities/user/api/fetchUserProvider';

import { PATCHNOTE_URL, INQUIRY_URL } from '@/shared/api';
import { ExternalLink } from '@/shared/ui';

import * as styles from './index.css';
import AlertHexagon from '../../../../../public/icons/icon-alert-hexagon.svg';
import ArrowRight from '../../../../../public/icons/icon-arrow-right.svg';
import LogOut from '../../../../../public/icons/icon-logout.svg';
import Mail from '../../../../../public/icons/icon-mail.svg';
import UserDelete from '../../../../../public/icons/icon-user-delete.svg';
import UserRevokeModal from '../UserRevokeModal';

interface UserPageClientProps {
  userInfo: {
    email: string;
    name: string;
    createdAt: string;
  };
  likedReviewCount: number;
  writtenReviewCount: number;
  favMenuCount: number;
}

export default function UserPageClient({
  userInfo,
  likedReviewCount,
  writtenReviewCount,
  favMenuCount,
}: UserPageClientProps) {
  const { refresh } = useAuth();
  const router = useRouter();
  const [isRevokeModalOpen, setIsRevokeModalOpen] = useState(false);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);
  const [isRevokeDialogOpen, setIsRevokeDialogOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [selectedReasonType, setSelectedReasonType] = useState<string>('');
  const [isRevoking, setIsRevoking] = useState(false);

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      await refresh();
      window.location.href = '/';
    }
  };

  const handleRevoke = async (reasonType: string) => {
    try {
      setIsRevoking(true);
      await submitRevokeReason(reasonType);
      const provider = await fetchUserProvider();
      const result = await submitUserRevoke(provider);
      if (result.success) {
        await handleLogout();
      }
    } catch (error) {
      snackbar.error(
        '회원 탈퇴에 실패했어요. 오류가 반복되면 관리자에게 문의해주세요.',
      );
      console.error(error);
    } finally {
      setIsRevoking(false);
    }
  };

  const stats = [
    { label: '찜한 메뉴', count: favMenuCount, href: '/user/fav-menu' },
    { label: '작성한 리뷰', count: writtenReviewCount, href: '/user/my' },
    { label: '공감한 리뷰', count: likedReviewCount, href: '/user/fav' },
  ];

  const rowContent = (icon: ReactNode, label: string) => (
    <>
      <span className={styles.rowLabel}>
        {icon}
        {label}
      </span>
      <ArrowRight className={styles.rowArrow} />
    </>
  );

  return (
    <div className={styles.container}>
      <div className={styles.profile}>
        <p className={styles.name}>{userInfo.name}님</p>
        <p className={styles.email}>{userInfo.email}</p>
      </div>
      <div className={styles.stats}>
        {stats.map(stat => (
          <Link key={stat.href} href={stat.href} className={styles.stat}>
            <span className={styles.statLabel}>{stat.label}</span>
            <span className={styles.statCount}>{stat.count}</span>
          </Link>
        ))}
      </div>
      <div className={styles.menu}>
        <p className={styles.menuTitle}>고객지원</p>
        <ExternalLink href={PATCHNOTE_URL} className={styles.row}>
          {rowContent(<AlertHexagon />, '패치노트')}
        </ExternalLink>
        <ExternalLink href={INQUIRY_URL} className={styles.row}>
          {rowContent(<Mail />, '의견 남기기')}
        </ExternalLink>
        <button
          onClick={() => setIsLogoutDialogOpen(true)}
          className={styles.row}
        >
          {rowContent(<LogOut />, '로그아웃')}
        </button>
        <button
          onClick={() => setIsRevokeDialogOpen(true)}
          className={styles.row}
        >
          {rowContent(<UserDelete />, '탈퇴하기')}
        </button>
      </div>

      <Dialog
        open={isLogoutDialogOpen}
        title='로그아웃'
        description='정말 로그아웃할까요?'
        confirmText='로그아웃'
        onClose={() => setIsLogoutDialogOpen(false)}
        onConfirm={async () => {
          setIsLoggingOut(true);
          await handleLogout();
          setIsLoggingOut(false);
        }}
        pending={isLoggingOut}
      />

      <Dialog
        open={isRevokeDialogOpen}
        title='탈퇴하기'
        description='정말 탈퇴할까요?'
        confirmText='탈퇴하기'
        onClose={() => setIsRevokeDialogOpen(false)}
        onConfirm={() => {
          setIsRevokeDialogOpen(false);
          setIsRevokeModalOpen(true);
        }}
      />

      <UserRevokeModal
        isOpen={isRevokeModalOpen}
        onClose={() => setIsRevokeModalOpen(false)}
        onConfirm={handleRevoke}
        isLoading={isRevoking}
        refresh={refresh}
        router={router}
        selectedReasonType={selectedReasonType}
        setSelectedReasonType={setSelectedReasonType}
      />
    </div>
  );
}
