import { style } from '@vanilla-extract/css';

import { scrollbarHide } from '@/shared/styles';

export const container = style({
  display: 'flex',
  minHeight: 0,
  flex: '1 1 0%',
  flexDirection: 'column',
});

export const inputFallback = style({ height: '68px' });

export const scrollArea = style([
  scrollbarHide,
  {
    minHeight: 0,
    flex: '1 1 0%',
    overflowY: 'scroll',
  },
]);
