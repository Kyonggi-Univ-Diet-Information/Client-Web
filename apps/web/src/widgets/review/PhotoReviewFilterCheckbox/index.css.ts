import { style, styleVariants } from '@vanilla-extract/css';

import { vars } from '@/shared/styles';

export const label = style({
  display: 'flex',
  cursor: 'pointer',
  alignItems: 'center',
  gap: '0.375rem',
});

const checkboxBase = style({
  display: 'flex',
  width: '18px',
  height: '18px',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '0.25rem',
  borderWidth: '1px',
  borderStyle: 'solid',
});

export const checkbox = styleVariants({
  checked: [
    checkboxBase,
    {
      borderColor: vars.color.primary500,
      backgroundColor: vars.color.primary500,
    },
  ],
  unchecked: [
    checkboxBase,
    { borderColor: vars.color.grey400, backgroundColor: '#fff' },
  ],
});

export const checkIcon = style({ color: '#fff' });

export const text = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 500,
  color: '#555',
});

export const countSkeleton = style({
  display: 'inline-block',
  height: '1rem',
  width: '1.5rem',
  verticalAlign: 'middle',
});
