import { style } from '@vanilla-extract/css';

import { vars } from '@/shared/styles';

export const container = style({
  display: 'flex',
  minHeight: '60vh',
  width: '100%',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '1rem',
});

export const description = style({ color: vars.color.grey600 });
