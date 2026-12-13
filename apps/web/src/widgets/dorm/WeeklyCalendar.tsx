'use client';

import { isWeekend } from '@/entities/dorm/model/date';
import {
  DORM_DAY_NAME,
  DORM_DAY_SHORT,
  type DormDay,
} from '@/entities/dorm/model/dormDay';

import * as styles from './WeeklyCalendar.css';

function getWeekDates(today: Date): Date[] {
  const monday = new Date(today);
  const diffToMonday = (today.getDay() + 6) % 7;
  monday.setDate(today.getDate() - diffToMonday);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
}

export default function WeeklyCalendar({
  currentDay,
  onSelectDay,
}: {
  currentDay: DormDay;
  onSelectDay: (day: DormDay) => void;
}) {
  const weekDates = getWeekDates(new Date());

  return (
    <div className={styles.calendar}>
      {DORM_DAY_NAME.map((day, index) => {
        const isSelected = day === currentDay;
        const weekend = isWeekend(day);

        return (
          <button
            key={day}
            type='button'
            onClick={() => onSelectDay(day)}
            className={styles.day[isSelected ? 'selected' : 'default']}
          >
            <span
              className={styles.weekday[isSelected ? 'selected' : 'default']}
            >
              {DORM_DAY_SHORT[day]}
            </span>
            <span
              className={
                styles.date[
                  isSelected ? 'selected' : weekend ? 'weekend' : 'default'
                ]
              }
            >
              {weekDates[index].getDate()}
            </span>
          </button>
        );
      })}
    </div>
  );
}
