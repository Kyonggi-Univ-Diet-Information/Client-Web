import type { ReviewKeywords } from '@/entities/review/api/api.type';
import { getReviewKeywordLabels } from '@/entities/review/model/reviewKeywords';

import { cn } from '@/shared/lib';

import * as styles from './ReviewKeywordChips.css';

interface ReviewKeywordChipsProps {
  keywords: Partial<ReviewKeywords>;
  className?: string;
}

export default function ReviewKeywordChips({
  keywords,
  className,
}: ReviewKeywordChipsProps) {
  const labels = getReviewKeywordLabels(keywords);

  if (labels.length === 0) return null;

  return (
    <ul className={cn(styles.list, className)}>
      {labels.map(label => (
        <li key={label} className={styles.chip}>
          {label}
        </li>
      ))}
    </ul>
  );
}
