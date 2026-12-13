import { style } from '@vanilla-extract/css';

import { gutterX, scrollbarHide } from '@/shared/styles';

export const carousel = style([
  scrollbarHide,
  gutterX,
  {
    display: 'flex',
    gap: '0.625rem',
    overflowX: 'scroll',
    paddingTop: '0.625rem',
    paddingBottom: '2.25rem',
  },
]);

export const card = style({
  width: '293px',
  flexShrink: 0,
});
