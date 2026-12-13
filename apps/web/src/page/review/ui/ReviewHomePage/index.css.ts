import { style } from '@vanilla-extract/css';

import { gutterX, media, vars } from '@/shared/styles';

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(1, minmax(0, 1fr))',
  '@media': {
    [media.lg]: { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
  },
});

export const topMenu = style([
  gutterX,
  { paddingTop: '0.625rem', paddingBottom: '1.25rem' },
]);

export const divider = style({
  height: '0.375rem',
  width: '100%',
  backgroundColor: vars.color.grey100,
  '@media': {
    [media.lg]: { display: 'none' },
  },
});

export const recentReview = style([gutterX, { paddingBlock: '1.5rem' }]);
