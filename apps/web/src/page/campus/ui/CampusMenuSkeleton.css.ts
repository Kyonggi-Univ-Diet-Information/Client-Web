import { style } from '@vanilla-extract/css';

import {
  media,
  pulse,
  scrollbarHide,
  skeletonBone,
  vars,
} from '@/shared/styles';

export const chipRow = style([
  scrollbarHide,
  {
    display: 'flex',
    gap: '0.5rem',
    overflowX: 'hidden',
    borderBottom: `1px solid ${vars.color.grey100}`,
    paddingInline: '1rem',
    paddingBlock: '0.5rem',
  },
]);

export const chip = style([
  pulse,
  {
    height: '2rem',
    flexShrink: 0,
    borderRadius: '9999px',
    backgroundColor: vars.color.grey100,
  },
]);

export const listHeader = style([
  pulse,
  {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingInline: '1rem',
    paddingBlock: '0.5rem',
    '@media': {
      [media.md]: { paddingInline: vars.spacing.gutter },
    },
  },
]);

export const headerBoneWide = style([
  skeletonBone,
  { height: '1rem', width: '4rem' },
]);
export const headerBoneNarrow = style([
  skeletonBone,
  { height: '1rem', width: '2.5rem' },
]);

export const list = style({
  display: 'flex',
  flexDirection: 'column',
  '@media': {
    [media.md]: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: '1rem',
    },
  },
});

export const card = style([
  pulse,
  {
    display: 'flex',
    gap: '0.75rem',
    borderTop: `1px solid ${vars.color.grey100}`,
    paddingInline: '1rem',
    paddingBlock: '0.875rem',
    '@media': {
      [media.md]: { paddingInline: vars.spacing.gutter },
    },
  },
]);

export const cardImage = style([
  skeletonBone,
  {
    width: '116px',
    height: '116px',
    flexShrink: 0,
    borderRadius: '0.5rem',
  },
]);

export const cardBody = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.375rem',
  paddingInline: '0.25rem',
});

export const cardTitleGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
});

export const cardTitle = style([
  skeletonBone,
  { height: '1.25rem', width: '8rem' },
]);
export const cardPrice = style([
  skeletonBone,
  { height: '1.5rem', width: '5rem' },
]);
export const cardMeta = style([
  skeletonBone,
  { height: '1rem', width: '6rem' },
]);
