'use client';

import { Section, Tab } from '@kiryong/design-system';
import { useState } from 'react';

import type { FetchDormMenuResponse } from '@/entities/dorm/api/api.model';
import { DORM_DAY_KEY, type DormDay } from '@/entities/dorm/model/dormDay';
import type { DormTime } from '@/entities/dorm/model/dormTime';

import { cn } from '@/shared/lib';
import { getCurrentDate } from '@/shared/lib/date';

import DormMenuAll from './DormMenuAll';
import DormMenuAnimatedWrapper from './DormMenuAnimatedWrapper';
import * as styles from './DormSection.css';
import WeeklyCalendar from './WeeklyCalendar';

function getCurrentMealTime(): DormTime {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  if (minutes < 11 * 60 + 30) return 'BREAKFAST';
  if (minutes < 17 * 60 + 30) return 'LUNCH';
  return 'DINNER';
}

const MEAL_TIME_OPTIONS: { value: DormTime; label: string }[] = [
  { value: 'BREAKFAST', label: '조식' },
  { value: 'LUNCH', label: '중식' },
  { value: 'DINNER', label: '석식' },
];

export default function DormSection({
  dormMenu,
  initialDay,
  className,
}: {
  dormMenu: FetchDormMenuResponse | null;
  initialDay?: DormDay;
  className?: string;
}) {
  const today = getCurrentDate().getDay();
  const [currentDay, setCurrentDay] = useState<DormDay>(
    initialDay ?? DORM_DAY_KEY[today],
  );
  const [mealTime, setMealTime] = useState<DormTime>(getCurrentMealTime);
  const isWeekMenuUploaded = Object.values(dormMenu ?? {}).some(dayMenu =>
    Object.values(dayMenu).some(timeMenu => timeMenu.status === 'OPEN'),
  );

  return (
    <Section className={cn(styles.section, className)}>
      <WeeklyCalendar currentDay={currentDay} onSelectDay={setCurrentDay} />
      <Tab
        size='sm'
        options={MEAL_TIME_OPTIONS}
        value={mealTime}
        onChange={value => setMealTime(value as DormTime)}
      />
      <Section.Content className={styles.content}>
        <DormMenuAnimatedWrapper currentDay={currentDay}>
          <DormMenuAll
            dayMenu={dormMenu?.[currentDay] ?? null}
            mealTime={mealTime}
            isToday={currentDay === DORM_DAY_KEY[today]}
            isWeekend={currentDay === 'SATURDAY' || currentDay === 'SUNDAY'}
            isWeekMenuUploaded={isWeekMenuUploaded}
          />
        </DormMenuAnimatedWrapper>
      </Section.Content>
    </Section>
  );
}
