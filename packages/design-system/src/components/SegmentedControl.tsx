'use client';

import { cn } from '../lib/cn';
import { segmentedControlButton, segmentedControlContainer } from './SegmentedControl.css';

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
    <div className={cn(segmentedControlContainer, className)}>
      {options.map(option => (
        <button
          key={option.value}
          type='button'
          onClick={() => onChange(option.value)}
          className={segmentedControlButton({ selected: value === option.value })}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
