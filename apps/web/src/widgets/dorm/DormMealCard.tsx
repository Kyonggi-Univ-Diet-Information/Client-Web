'use client';

import { Info } from 'lucide-react';

import DormNoDataMessage from '@/widgets/dorm/DormNoDataMessage';

import type { DormMenu, DormMenuStatus } from '@/entities/dorm/api/api.type';
import { DORM_TIME_RANGE, type DormTime } from '@/entities/dorm/model/dormTime';

import * as styles from './DormMealCard.css';

type ServingStatus = '배식 예정' | '배식 중' | '배식 종료';

const SERVING_STATUS_CLASS: Record<ServingStatus, string> = {
  '배식 예정': styles.servingBadge.upcoming,
  '배식 중': styles.servingBadge.serving,
  '배식 종료': styles.servingBadge.ended,
};

export function getServingStatus(mealTime: DormTime): ServingStatus {
  const { start, end } = DORM_TIME_RANGE[mealTime];
  const toMinutes = (time: string) => {
    const [hour, minute] = time.split(':').map(Number);
    return hour * 60 + minute;
  };
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  if (nowMinutes < toMinutes(start)) return '배식 예정';
  return nowMinutes < toMinutes(end) ? '배식 중' : '배식 종료';
}

export default function DormMealCard({
  mealTime,
  status,
  contents,
  isToday,
}: {
  mealTime: DormTime;
  status: DormMenuStatus;
  contents: DormMenu[];
  isToday: boolean;
}) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.mealLabel}>
          {DORM_TIME_RANGE[mealTime].label}
        </span>
        {isToday && <ServingStatusBadge status={getServingStatus(mealTime)} />}
      </div>
      {status !== 'OPEN' ? (
        <DormNoDataMessage status={status} />
      ) : (
        <>
          <div className={styles.menuList}>
            {contents.map(menuItem => (
              <div key={menuItem.id} className={styles.menuItem}>
                <span className={styles.bullet} />
                <span className={styles.menuName}>
                  {menuItem.dietFoodDTO.name}
                </span>
              </div>
            ))}
          </div>
          <div className={styles.noticeWrapper}>
            <div className={styles.notice}>
              <Info size={14} className={styles.noticeIcon} />
              <span className={styles.noticeText}>
                메뉴는 사정에 따라 변경될 수 있어요
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function ServingStatusBadge({ status }: { status: ServingStatus }) {
  return <span className={SERVING_STATUS_CLASS[status]}>{status}</span>;
}
