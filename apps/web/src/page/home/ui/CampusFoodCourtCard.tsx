import Link from 'next/link';

import { cn } from '@/shared/lib';

import * as styles from './CampusFoodCourtCard.css';

export interface CampusFoodCourt {
  href: string;
  title: string;
  location: string;
  operatingHours: string;
  orderDeadline: string;
}

export default function CampusFoodCourtCard({
  href,
  location,
  operatingHours,
  orderDeadline,
  viewMenuText,
  className,
}: CampusFoodCourt & {
  viewMenuText: string;
  className?: string;
}) {
  return (
    <div className={cn(styles.card, className)}>
      <div className={styles.header}>
        <h3 className={styles.location}>{location}</h3>
        <Link href={href} className={styles.menuLink}>
          {viewMenuText}
        </Link>
      </div>
      <div className={styles.infoGrid}>
        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>평일 운영</span>
          <span className={styles.infoValue}>{operatingHours}</span>
        </div>
        <div className={styles.infoItemIndented}>
          <span className={styles.infoLabel}>주문 마감</span>
          <span className={styles.infoValue}>{orderDeadline}</span>
        </div>
      </div>
    </div>
  );
}
