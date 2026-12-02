'use client';

import { Skeleton } from '@kiryong/design-system';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { cn } from '@/shared/lib';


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
    <label className='flex cursor-pointer items-center gap-1.5'>
      <CheckboxPrimitive.Root
        checked={checked}
        onCheckedChange={handleChange}
        className={cn(
          // eslint-disable-next-line tailwindcss/no-arbitrary-value
          'flex size-[18px] shrink-0 items-center justify-center rounded border',
          checked
            ? 'border-primary-500 bg-primary-500'
            : 'border-grey-400 bg-white',
        )}
      >
        <CheckboxPrimitive.Indicator>
          <Check size={12} strokeWidth={3} className='text-white' />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>

      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <span className='text-sm font-medium text-[#555]'>
        사진 리뷰만 보기{' '}
        {count === undefined ? (
          <Skeleton className='inline-block h-4 w-6 align-middle' />
        ) : (
          count
        )}
      </span>
    </label>
  );
}
