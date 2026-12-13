import { style } from '@vanilla-extract/css';

import { gutterX, media, pulse, skeletonBone, vars } from '@/shared/styles';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  paddingBottom: '7rem',
});

export const rating = style([
  pulse,
  {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '2rem',
    backgroundColor: '#fff',
    paddingRight: '2.5rem',
    paddingBottom: '1rem',
    paddingLeft: '2rem',
    '@media': {
      [media.md]: { paddingInline: vars.spacing.gutter },
    },
  },
]);

export const ratingSummary = style({
  display: 'flex',
  height: '100%',
  width: '72px',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.375rem',
});

export const ratingScore = style([
  skeletonBone,
  { height: '38px', width: '3.5rem' },
]);

export const starRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.125rem',
});

export const star = style({
  width: '1rem',
  height: '1rem',
  borderRadius: '0.25rem',
  backgroundColor: vars.color.grey100,
});

export const distribution = style({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  gap: '0.25rem',
});

export const distributionRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
});

export const distributionLabel = style([
  skeletonBone,
  { height: '1rem', width: '1.5rem', flexShrink: 0 },
]);

export const distributionBar = style({
  height: '0.25rem',
  flex: '1 1 0%',
  borderRadius: '9999px',
  backgroundColor: vars.color.grey100,
});

export const distributionCount = style([
  skeletonBone,
  { height: '1rem', width: '1rem', flexShrink: 0 },
]);

export const countHeader = style([
  gutterX,
  pulse,
  {
    borderTop: `6px solid ${vars.color.grey100}`,
    paddingBlock: '1rem',
  },
]);

export const countTitle = style([
  skeletonBone,
  { height: '1.75rem', width: '7rem' },
]);

export const filterRow = style([
  gutterX,
  pulse,
  {
    display: 'flex',
    justifyContent: 'flex-end',
    paddingBlock: '0.5rem',
  },
]);

export const filterBone = style([
  skeletonBone,
  { height: '1.25rem', width: '4rem' },
]);

export const item = style([
  gutterX,
  pulse,
  {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    borderTop: `1px solid ${vars.color.grey100}`,
    paddingBlock: '1.25rem',
  },
]);

export const profileRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
});

export const avatar = style({
  width: '2.25rem',
  height: '2.25rem',
  flexShrink: 0,
  borderRadius: '9999px',
  backgroundColor: vars.color.grey100,
});

export const nickname = style([
  skeletonBone,
  { height: '1rem', width: '4rem' },
]);

export const body = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
});

export const bodyHeader = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const stars = style({ display: 'flex', gap: '0.125rem' });

export const itemStar = style({
  width: '18px',
  height: '18px',
  borderRadius: '0.25rem',
  backgroundColor: vars.color.grey100,
});

export const date = style([skeletonBone, { height: '1rem', width: '4rem' }]);

export const lines = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
  paddingTop: '0.25rem',
});

export const lineFull = style([
  skeletonBone,
  { height: '21px', width: '100%' },
]);
export const lineShort = style([
  skeletonBone,
  { height: '21px', width: '80%' },
]);

export const footer = style({ display: 'flex', justifyContent: 'flex-end' });

export const footerBone = style([
  skeletonBone,
  { height: '1.5rem', width: '3.5rem' },
]);
