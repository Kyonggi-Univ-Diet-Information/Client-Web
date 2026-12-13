import { style } from '@vanilla-extract/css';

import { vars } from '@/shared/styles';

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: '1rem',
});

export const item = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  borderRadius: '16px',
  backgroundColor: '#fff',
  padding: '1rem',
});

export const title = style({
  paddingInline: '0.25rem',
  fontSize: '1rem',
  lineHeight: '1.5rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const card = style({
  borderRadius: 0,
  backgroundColor: 'transparent',
  padding: 0,
});
