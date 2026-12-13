import { style } from '@vanilla-extract/css';

import { vars } from '@/shared/styles';

export const menuText = style({ color: vars.color.grey600 });

export const menuRow = style({
  display: 'flex',
  justifyContent: 'space-between',
  color: vars.color.grey600,
});
