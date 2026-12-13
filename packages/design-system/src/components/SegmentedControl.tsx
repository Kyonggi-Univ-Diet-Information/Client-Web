'use client';

import { cn } from '../lib/cn';

interface SegmentedControlOption {
  value: string;
  label: string;
}

export default function SegmentedControl({
  options,
  value,
  onChange,
  className,
}: {
  options: SegmentedControlOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex items-center gap-0.5 rounded-full bg-white p-1.5',
        className,
      )}
    >
      {options.map(option => (
        <button
          key={option.value}
          type='button'
          onClick={() => onChange(option.value)}
          className={cn(
            'flex-1 whitespace-nowrap px-4 text-base transition-colors',
            value === option.value
              ? 'rounded-full bg-[#25251f] py-3 font-semibold text-white shadow-[0px_2px_2px_rgba(0,0,0,0.1)]'
              : 'rounded-lg py-2.5 font-medium text-[#999]',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
