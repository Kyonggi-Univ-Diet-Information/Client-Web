'use client';

import { cn } from '../lib/cn';
import {
  tabButtonBase,
  tabButtonMd,
  tabButtonSelectedText,
  tabButtonSelectedUnderline,
  tabButtonSm,
  tabButtonTextVariant,
  tabButtonUnselectedText,
  tabButtonUnselectedUnderline,
  tabContainer,
  tabIndicatorBase,
  tabIndicatorMd,
  tabIndicatorSm,
  tabListText,
  tabListUnderline,
  tabTrackMd,
  tabTrackSm,
} from './Tab.css';

interface TabOption {
  value: string;
  label: string;
}

const SIZE_BUTTON_STYLE = {
  sm: tabButtonSm,
  md: tabButtonMd,
} as const;

const SIZE_TRACK_STYLE = {
  sm: tabTrackSm,
  md: tabTrackMd,
} as const;

const SIZE_INDICATOR_STYLE = {
  sm: tabIndicatorSm,
  md: tabIndicatorMd,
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
  size?: 'sm' | 'md';
  variant?: 'underline' | 'text';
  className?: string;
}) {
  const selectedIndex = Math.max(
    options.findIndex(option => option.value === value),
    0,
  );
  const gapPx = 4;

  return (
    <div className={cn(tabContainer, className)}>
      <div className={variant === 'text' ? tabListText : tabListUnderline}>
        {options.map(option => {
          const isSelected = option.value === value;

          let buttonSelectedStyle: string;
          let buttonUnselectedStyle: string;

          if (variant === 'text') {
            buttonSelectedStyle = tabButtonSelectedText;
            buttonUnselectedStyle = tabButtonUnselectedText;
          } else {
            buttonSelectedStyle = tabButtonSelectedUnderline;
            buttonUnselectedStyle = tabButtonUnselectedUnderline;
          }

          return (
            <button
              key={option.value}
              type='button'
              onClick={() => onChange(option.value)}
              className={cn(
                tabButtonBase,
                SIZE_BUTTON_STYLE[size],
                variant === 'text' && tabButtonTextVariant,
                isSelected ? buttonSelectedStyle : buttonUnselectedStyle,
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      {variant === 'underline' && (
        <div className={SIZE_TRACK_STYLE[size]}>
          <div
            className={cn(tabIndicatorBase, SIZE_INDICATOR_STYLE[size])}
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
