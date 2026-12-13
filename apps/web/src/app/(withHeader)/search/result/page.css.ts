import { style } from '@vanilla-extract/css';

import { vars } from '@/shared/styles';

export const chipNavigation = style({ paddingTop: '0.75rem' });

export const divider = style({
  height: '0.625rem',
  flexShrink: 0,
  backgroundColor: vars.color.grey100,
});

export const sortFallback = style({ height: '46px' });
