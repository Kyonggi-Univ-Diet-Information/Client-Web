'use client';

import { motion } from 'motion/react';
import { useId } from 'react';

import { cn } from '../lib/cn';
import {
  segmentedControlButton,
  segmentedControlContainer,
  segmentedControlIndicator,
  segmentedControlLabel,
} from './SegmentedControl.css';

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
  const layoutId = `segmented-control-indicator-${useId()}`;

  return (
    <div className={cn(segmentedControlContainer, className)}>
      {options.map(option => {
        const selected = value === option.value;
        return (
          <button
            key={option.value}
            type='button'
            onClick={() => onChange(option.value)}
            className={segmentedControlButton({ selected })}
          >
            {selected && (
              <motion.span
                layoutId={layoutId}
                className={segmentedControlIndicator}
                // borderRadius를 style로 넘겨야 layout 애니메이션 중 scale 왜곡을 motion이 보정해 원형이 유지돼요
                style={{ borderRadius: 9999 }}
                transition={{ type: 'spring', stiffness: 500, damping: 40 }}
              />
            )}
            <span className={segmentedControlLabel}>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
