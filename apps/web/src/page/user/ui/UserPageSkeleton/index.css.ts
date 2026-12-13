import { style } from '@vanilla-extract/css';

import { gutterX, media, pulse, skeletonBone, vars } from '@/shared/styles';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  paddingTop: '0.625rem',
});

export const profile = style([
  pulse,
  {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '0.75rem',
    backgroundColor: '#fff',
    paddingTop: '0.625rem',
    paddingRight: '1.25rem',
    paddingBottom: '1.25rem',
  },
]);

export const profileName = style([
  skeletonBone,
  { height: '1.75rem', width: '6rem' },
]);
export const profileEmail = style([
  skeletonBone,
  { height: '1.25rem', width: '10rem' },
]);

export const stats = style([
  pulse,
  {
    display: 'flex',
    gap: '0.625rem',
    borderTop: `1px solid ${vars.color.grey200}`,
    backgroundColor: '#fff',
    paddingInline: '1.25rem',
    paddingTop: '18px',
    paddingBottom: '1.5rem',
    '@media': {
      [media.md]: { paddingInline: vars.spacing.gutter },
    },
  },
]);

export const stat = style({
  display: 'flex',
  width: '110px',
  flexDirection: 'column',
  gap: '0.125rem',
});

export const statLabel = style([
  skeletonBone,
  { height: '1rem', width: '4rem' },
]);
export const statCount = style([
  skeletonBone,
  { marginTop: '0.25rem', height: '3rem', width: '2.5rem' },
]);

export const menu = style([
  pulse,
  {
    marginInline: '1rem',
    marginTop: '0.875rem',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '14px',
    backgroundColor: '#fff',
    paddingBlock: '0.5rem',
    '@media': {
      [media.md]: { marginInline: vars.spacing.gutter },
    },
  },
]);

export const menuTitle = style([
  skeletonBone,
  {
    marginInline: '0.875rem',
    marginBlock: '0.375rem',
    height: '1.25rem',
    width: '4rem',
  },
]);

export const menuRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingInline: '0.875rem',
  paddingBlock: '0.625rem',
});

export const menuLabel = style([
  skeletonBone,
  { height: '1.25rem', width: '6rem' },
]);
export const menuIcon = style([
  skeletonBone,
  { height: '1.25rem', width: '1.25rem' },
]);

export const listHeader = style([
  gutterX,
  pulse,
  {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
]);

export const listTitle = style([
  skeletonBone,
  { height: '1.75rem', width: '7rem' },
]);
export const listDescription = style([
  skeletonBone,
  { height: '1rem', width: '12rem' },
]);

export const reviewList = style([
  gutterX,
  {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    paddingTop: '0.5rem',
  },
]);

export const reviewCard = style([
  pulse,
  {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.375rem',
    borderRadius: '0.75rem',
    border: `1px solid ${vars.color.grey100}`,
    paddingInline: '1rem',
    paddingBlock: '0.75rem',
  },
]);

export const row = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const reviewName = style([
  skeletonBone,
  { height: '1.25rem', width: '6rem' },
]);
export const reviewDate = style([
  skeletonBone,
  { height: '1rem', width: '4rem' },
]);

export const reviewMeta = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.375rem',
});

export const reviewBadge = style({
  height: '1.25rem',
  width: '2.5rem',
  borderRadius: '9999px',
  backgroundColor: vars.color.grey100,
});

export const reviewMetaText = style([
  skeletonBone,
  { height: '1.25rem', width: '7rem' },
]);

export const reviewLines = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
  paddingTop: '0.125rem',
});

export const reviewLineFull = style([
  skeletonBone,
  { height: '1rem', width: '100%' },
]);
export const reviewLineShort = style([
  skeletonBone,
  { height: '1rem', width: '80%' },
]);

export const favList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  paddingTop: '0.5rem',
});

export const favCard = style([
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

export const favProfile = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
});

export const favAvatar = style({
  width: '2.25rem',
  height: '2.25rem',
  flexShrink: 0,
  borderRadius: '9999px',
  backgroundColor: vars.color.grey100,
});

export const favNickname = style([
  skeletonBone,
  { height: '1rem', width: '4rem' },
]);

export const favBody = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
});

export const favStars = style({ display: 'flex', gap: '0.125rem' });

export const favStar = style({
  width: '18px',
  height: '18px',
  borderRadius: '0.25rem',
  backgroundColor: vars.color.grey100,
});

export const favDate = style([skeletonBone, { height: '1rem', width: '4rem' }]);

export const favLines = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
  paddingTop: '0.25rem',
});

export const favLineFull = style([
  skeletonBone,
  { height: '21px', width: '100%' },
]);
export const favLineShort = style([
  skeletonBone,
  { height: '21px', width: '80%' },
]);

export const favFooter = style({ display: 'flex', justifyContent: 'flex-end' });
export const favFooterBone = style([
  skeletonBone,
  { height: '1.5rem', width: '3.5rem' },
]);
