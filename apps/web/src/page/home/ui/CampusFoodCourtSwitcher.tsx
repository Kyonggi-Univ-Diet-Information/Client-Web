'use client';

import { SegmentedControl } from '@kiryong/design-system';
import { useState } from 'react';

import { FOOD_COURT_ID } from '@/shared/api';

import CampusFoodCourtCard, {
  type CampusFoodCourt,
} from './CampusFoodCourtCard';
import * as styles from './CampusFoodCourtSwitcher.css';
import OrderOnlyBadge from './OrderOnlyBadge';

function isESquareOnlyOrderTime(): boolean {
  const now = new Date();
  const totalMinutes = now.getHours() * 60 + now.getMinutes();
  const morningStart = 7 * 60 + 30; // 07:30
  const morningEnd = 8 * 60 + 29; // 08:29
  const eveningStart = 19 * 60; // 19:00
  const eveningEnd = 19 * 60 + 29; // 19:29
  return (
    (totalMinutes >= morningStart && totalMinutes <= morningEnd) ||
    (totalMinutes >= eveningStart && totalMinutes <= eveningEnd)
  );
}

export default function CampusFoodCourtSwitcher({
  campusFoodCourts,
}: {
  campusFoodCourts: CampusFoodCourt[];
}) {
  const [selectedHref, setSelectedHref] = useState(campusFoodCourts[0].href);
  const selected =
    campusFoodCourts.find(
      campusFoodCourt => campusFoodCourt.href === selectedHref,
    ) ?? campusFoodCourts[0];

  const eSquareIndex = campusFoodCourts.findIndex(c =>
    c.href.includes(FOOD_COURT_ID.E_SQUARE),
  );
  const showBadge = isESquareOnlyOrderTime() && eSquareIndex !== -1;
  const badgeLeftPercent =
    ((eSquareIndex + 0.5) / campusFoodCourts.length) * 100;

  return (
    <div className={styles.container}>
      <div className={styles.controlWrapper}>
        {showBadge && (
          <div
            className={styles.badge}
            style={{ left: `${badgeLeftPercent}%` }}
          >
            <OrderOnlyBadge />
          </div>
        )}
        <SegmentedControl
          options={campusFoodCourts.map(campusFoodCourt => ({
            value: campusFoodCourt.href,
            label: campusFoodCourt.title,
          }))}
          value={selectedHref}
          onChange={setSelectedHref}
        />
      </div>
      <CampusFoodCourtCard {...selected} viewMenuText='메뉴보기' />
    </div>
  );
}
