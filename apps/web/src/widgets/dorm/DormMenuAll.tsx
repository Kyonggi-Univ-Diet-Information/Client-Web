'use client';

import { AnimatedCard, Section } from '@kiryong/design-system';

import DormMealCard from '@/widgets/dorm/DormMealCard';

import type { DormDayMenu, DormMenuStatus } from '@/entities/dorm/api/api.type';
import type { DormTime } from '@/entities/dorm/model';

import * as styles from './DormMenuAll.css';

interface DormMenuSectionProps {
  dayMenu: DormDayMenu | null;
  mealTime: DormTime;
  isToday: boolean;
  isWeekend: boolean;
  isWeekMenuUploaded: boolean;
}

export function getDisplayStatus({
  status,
  isWeekend,
  isWeekMenuUploaded,
}: {
  status: DormMenuStatus | undefined;
  isWeekend: boolean;
  isWeekMenuUploaded: boolean;
}): DormMenuStatus {
  if (status === 'OPEN') return 'OPEN';
  if (isWeekend) return 'CLOSED';
  // 주간 메뉴가 업로드되기 전에는 서버가 CLOSED를 내려줄 수 있어, 미운영이 아닌 정보 없음으로 본다
  if (!isWeekMenuUploaded || !status) return 'NO_DATA';
  return status;
}

export default function DormMenuSection({
  dayMenu,
  mealTime,
  isToday,
  isWeekend,
  isWeekMenuUploaded,
}: DormMenuSectionProps) {
  const timeMenu = dayMenu?.[mealTime];
  const status = getDisplayStatus({
    status: timeMenu?.status,
    isWeekend,
    isWeekMenuUploaded,
  });

  return (
    <Section.Content className={styles.content}>
      <AnimatedCard index={0} className={styles.card}>
        <DormMealCard
          mealTime={mealTime}
          status={status}
          contents={timeMenu?.contents ?? []}
          isToday={isToday}
        />
      </AnimatedCard>
    </Section.Content>
  );
}
