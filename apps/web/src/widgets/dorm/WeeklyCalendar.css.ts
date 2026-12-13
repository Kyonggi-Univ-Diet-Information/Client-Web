import { style, styleVariants } from '@vanilla-extract/css';

import { vars } from '@/shared/styles';

export const calendar = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '0.375rem',
  paddingTop: '0.75rem',
});

const dayBase = style({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '0.25rem',
  borderRadius: '1rem',
  paddingBlock: '0.625rem',
});

export const day = styleVariants({
  selected: [
    dayBase,
    {
      backgroundColor: vars.color.primary500,
      boxShadow: '2px 4px 6px rgba(255, 101, 46, 0.2)',
    },
  ],
  default: [dayBase],
});

const weekdayBase = style({
  fontSize: '0.75rem',
  lineHeight: '1rem',
  fontWeight: 500,
});

export const weekday = styleVariants({
  selected: [weekdayBase, { color: '#fff' }],
  default: [weekdayBase, { color: vars.color.grey400 }],
});

const dateBase = style({
  fontSize: '1rem',
  lineHeight: '1.5rem',
  fontWeight: 600,
});

export const date = styleVariants({
  selected: [dateBase, { color: '#fff' }],
  weekend: [dateBase, { color: vars.color.grey400 }],
  default: [dateBase, { color: vars.color.grey900 }],
});
