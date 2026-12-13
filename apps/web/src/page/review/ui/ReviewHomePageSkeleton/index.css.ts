import { style } from '@vanilla-extract/css';

import { gutterX, media, pulse, skeletonBone, vars } from '@/shared/styles';

export const grid = style([
  gutterX,
  {
    display: 'grid',
    gridTemplateColumns: 'repeat(1, minmax(0, 1fr))',
    gap: '1.5rem',
    '@media': {
      [media.lg]: { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
    },
  },
]);

export const divider = style({
  position: 'relative',
  left: '50%',
  height: '0.375rem',
  width: '100vw',
  transform: 'translateX(-50%)',
  backgroundColor: vars.color.grey100,
  '@media': {
    [media.lg]: { display: 'none' },
  },
});

export const section = style([
  pulse,
  {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
]);

export const topMenuTitle = style([
  skeletonBone,
  { height: '1.75rem', width: '9rem' },
]);

export const topMenuList = style({
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  gap: '0.375rem',
});

export const topMenuItem = style([
  skeletonBone,
  { height: '3.5rem', width: '100%', borderRadius: '0.5rem' },
]);

export const recentTitle = style([
  skeletonBone,
  { height: '1.75rem', width: '6rem' },
]);

export const recentList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.625rem',
});

export const recentCard = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  borderRadius: '1rem',
  border: `1px solid ${vars.color.grey100}`,
  padding: '1rem',
});

export const recentCardTitle = style([
  skeletonBone,
  { height: '1.25rem', width: '8rem' },
]);
export const recentCardText = style([
  skeletonBone,
  { height: '1rem', width: '12rem' },
]);

export const chipRow = style({ display: 'flex', gap: '0.375rem' });

const chip = style({
  height: '1.75rem',
  borderRadius: '9999px',
  backgroundColor: vars.color.grey100,
});

export const chipWide = style([chip, { width: '5rem' }]);
export const chipNarrow = style([chip, { width: '4rem' }]);
