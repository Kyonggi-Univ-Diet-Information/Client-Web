'use client';

import { Skeleton } from '@kiryong/design-system';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

import * as styles from './PhotoReviewFilterCheckbox.css';

interface PhotoReviewFilterCheckboxProps {
  checked: boolean;
  count: number | undefined;
  currentPath: string;
  sort?: string;
}

export default function PhotoReviewFilterCheckbox({
  checked,
  count,
  currentPath,
  sort,
}: PhotoReviewFilterCheckboxProps) {
  const router = useRouter();

  const handleChange = () => {
    const params = new URLSearchParams();
    if (sort) params.set('sort', sort);
    if (!checked) params.set('hasImage', 'true');

    const query = params.toString();
    router.replace(query ? `${currentPath}?${query}` : currentPath);
  };

  return (
    <label className={styles.label}>
      <CheckboxPrimitive.Root
        checked={checked}
        onCheckedChange={handleChange}
        className={styles.checkbox[checked ? 'checked' : 'unchecked']}
      >
        <CheckboxPrimitive.Indicator>
          <Check size={12} strokeWidth={3} className={styles.checkIcon} />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>

      <span className={styles.text}>
        사진 리뷰만 보기{' '}
        {count === undefined ? (
          <Skeleton className={styles.countSkeleton} />
        ) : (
          count
        )}
      </span>
    </label>
  );
}
