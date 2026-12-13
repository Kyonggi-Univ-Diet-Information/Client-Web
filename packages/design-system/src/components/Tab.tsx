'use client';

import { cn } from '../lib/cn';

interface TabOption {
  value: string;
  label: string;
}

const TAB_SIZE_STYLES = {
  sm: {
    button: 'h-10 py-2.5 text-base',
    track: 'h-0.5',
  },
  md: {
    button: 'h-12 py-3 text-lg',
    track: 'h-1',
  },
} as const;

export default function Tab({
  options,
  value,
  onChange,
  size = 'sm',
  variant = 'underline',
  className,
}: {
  options: TabOption[];
  value: string;
  onChange: (value: string) => void;
  size?: keyof typeof TAB_SIZE_STYLES;
  variant?: 'underline' | 'text';
  className?: string;
}) {
  const selectedIndex = Math.max(
    options.findIndex(option => option.value === value),
    0,
  );
  const styles = TAB_SIZE_STYLES[size];
  const gapPx = 4;

  return (
    <div className={cn('flex flex-col', className)}>
      <div
        className={cn(
          'flex items-start gap-1',
          variant === 'text' ? 'border-grey-200 border-b pt-1' : 'p-1',
        )}
      >
        {options.map(option => (
          <button
            key={option.value}
            type='button'
            onClick={() => onChange(option.value)}
            className={cn(
              'flex-1 text-center transition-colors',
              styles.button,
              variant === 'text' && '-mb-px border-b-2 py-1',
              option.value === value
                ? cn(
                    'text-grey-900 font-semibold',
                    variant === 'text' && 'border-grey-900',
                  )
                : variant === 'text'
                  ? 'text-grey-400 border-transparent font-normal'
                  : 'text-grey-400 font-semibold',
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
      {variant === 'underline' && (
        <div
          className={cn(
            'bg-grey-100 relative w-full rounded-full',
            styles.track,
          )}
        >
          <div
            className={cn(
              'bg-grey-900 absolute inset-y-0 rounded-full transition-all duration-200',
              styles.track,
            )}
            style={{
              width: `calc((100% - ${(options.length - 1) * gapPx}px) / ${options.length})`,
              left: `calc(${selectedIndex} * ((100% - ${(options.length - 1) * gapPx}px) / ${options.length} + ${gapPx}px))`,
            }}
          />
        </div>
      )}
    </div>
  );
}
