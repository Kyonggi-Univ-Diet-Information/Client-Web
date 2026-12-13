'use client';

import { BottomSheet } from '@kiryong/design-system';
import { ChevronRight, X } from 'lucide-react';
import Link from 'next/link';

import CampusMenuImage from '@/widgets/campus/CampusMenuImage';

import { withReviewReferrer } from '@/features/review/model/reviewFunnel';

import type { RecentMenu } from '@/entities/campus/model/recentMenus';

import { FOOD_COURT_ID, FOOD_COURT_NAME } from '@/shared/api';
import { CAMPUS_RESTAURANT } from '@/shared/constants/campus/restaurant';

import * as styles from './RecentMenuSheet.css';

export default function RecentMenuSheet({
  menus,
  campusHref,
  onClose,
}: {
  menus: RecentMenu[];
  campusHref: string;
  onClose: () => void;
}) {
  return (
    <BottomSheet onClose={onClose}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <p className={styles.title}>먹어본 메뉴를 선택해주세요</p>
          <p className={styles.subtitle}>최근 본 메뉴 중에서 골라주세요.</p>
        </div>
        <button
          type='button'
          onClick={onClose}
          aria-label='닫기'
          className={styles.closeButton}
        >
          <X size={18} />
        </button>
      </div>

      <div className={styles.list}>
        {menus.map(menu => (
          <Link
            key={`${menu.foodCourt}-${menu.foodId}`}
            href={withReviewReferrer(
              `/review/${FOOD_COURT_ID[menu.foodCourt]}/${menu.foodId}/write`,
              'user_recent',
            )}
            className={styles.item}
          >
            <CampusMenuImage
              foodCourt={menu.foodCourt}
              menuId={menu.foodId}
              className={styles.thumbnail}
              sizes='48px'
            />
            <div className={styles.itemText}>
              <span className={styles.itemLocation}>
                {FOOD_COURT_NAME[menu.foodCourt]}
                {menu.subRestaurant && (
                  <>
                    <ChevronRight size={12} />
                    {CAMPUS_RESTAURANT[menu.subRestaurant]}
                  </>
                )}
              </span>
              <span className={styles.itemName}>{menu.name}</span>
            </div>
            <ChevronRight size={20} className={styles.chevron} />
          </Link>
        ))}
      </div>

      <div className={styles.footer}>
        찾는 메뉴가 없나요?{' '}
        <Link href={campusHref} className={styles.footerLink}>
          다른 메뉴 찾기
        </Link>
      </div>
    </BottomSheet>
  );
}
