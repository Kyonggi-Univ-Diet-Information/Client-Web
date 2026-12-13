'use client';

import { AnimatedCard, Section } from '@kiryong/design-system';

import DormMealCard from '@/widgets/dorm/DormMealCard';

import type { DormDayMenu } from '@/entities/dorm/api/api.type';
import { getDisplayStatus } from '@/entities/dorm/model/dormMenu';
import type { DormTime } from '@/entities/dorm/model/dormTime';

import * as styles from './index.css';

interface DormMenuSectionProps {
  dayMenu: DormDayMenu | null;
  mealTime: DormTime;
  isToday: boolean;
  isWeekend: boolean;
  isWeekMenuUploaded: boolean;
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
