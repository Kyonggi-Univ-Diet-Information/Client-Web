import { style } from '@vanilla-extract/css';

import { truncate, vars } from '@/shared/styles';

export const card = style({ height: '17.5rem' });

export const title = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  fontWeight: 600,
});

export const menuRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  color: vars.color.grey600,
});

export const menuName = style([truncate, { maxWidth: '70%' }]);

export const menuPrice = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  color: `color-mix(in oklab, ${vars.color.grey900} 40%, transparent)`,
});
