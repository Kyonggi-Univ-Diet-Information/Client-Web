import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

import { cn } from '@/shared/lib';

import * as styles from './CampusMenuListHeader.css';

export default function CampusMenuListHeader({
  totalCount,
  sortHref,
  sortLabel,
  className,
}: {
  totalCount: number;
  sortHref?: string;
  sortLabel?: string;
  className?: string;
}) {
  return (
    <div className={cn(styles.header, className)}>
      <p className={styles.total}>
        총 <span className={styles.totalCount}>{totalCount}개</span>
      </p>
      {sortHref && (
        <Link href={sortHref} className={styles.sortLink}>
          {sortLabel ?? '정렬'}
          <ChevronDown size={14} className={styles.sortIcon} />
        </Link>
      )}
    </div>
  );
}
