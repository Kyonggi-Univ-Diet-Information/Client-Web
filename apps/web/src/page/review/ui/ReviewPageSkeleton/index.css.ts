import { style } from '@vanilla-extract/css';

import {
  gutterX,
  pulse,
  scrollbarHide,
  skeletonBone,
  vars,
} from '@/shared/styles';

export const container = style([
  pulse,
  {
    display: 'flex',
    flexDirection: 'column',
    paddingBottom: '2.5rem',
  },
]);

export const hero = style({
  height: '380px',
  width: '100%',
  backgroundColor: vars.color.grey100,
});

export const info = style([
  gutterX,
  {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    paddingTop: '1.25rem',
  },
]);

export const row = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const name = style([skeletonBone, { height: '1.5rem', width: '10rem' }]);

export const stars = style({ display: 'flex', gap: '0.125rem' });

export const star = style({
  width: '18px',
  height: '18px',
  borderRadius: '0.25rem',
  backgroundColor: vars.color.grey100,
});

export const breadcrumb = style([
  skeletonBone,
  { height: '1rem', width: '8rem' },
]);
export const rating = style([skeletonBone, { height: '1rem', width: '3rem' }]);
export const price = style([skeletonBone, { height: '2rem', width: '7rem' }]);

export const divider = style({
  marginTop: '1.25rem',
  borderTop: `6px solid ${vars.color.grey100}`,
});

export const countSection = style([
  gutterX,
  pulse,
  {
    marginTop: '0.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBlock: '0.5rem',
  },
]);

export const countGroup = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
});

export const countIcon = style({
  width: '1.5rem',
  height: '1.5rem',
  borderRadius: '9999px',
  backgroundColor: vars.color.grey100,
});

export const countText = style([
  skeletonBone,
  { height: '1.5rem', width: '9rem' },
]);
export const countChevron = style([
  skeletonBone,
  { height: '1.25rem', width: '1.25rem' },
]);

export const menuSet = style([
  gutterX,
  pulse,
  {
    display: 'flex',
    flexDirection: 'column',
    borderTop: `6px solid ${vars.color.grey100}`,
    paddingTop: '1rem',
  },
]);

export const menuSetTitle = style([
  skeletonBone,
  { marginBottom: '1rem', height: '1.5rem', width: '6rem' },
]);

export const menuSetList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.625rem',
});

export const menuSetCard = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.375rem',
  borderRadius: '0.5rem',
  border: `1px solid ${vars.color.grey100}`,
  padding: '1rem',
});

export const menuSetName = style([
  skeletonBone,
  { height: '1.25rem', width: '10rem' },
]);
export const menuSetDescription = style([
  skeletonBone,
  { height: '1rem', width: '8rem' },
]);
export const menuSetFooter = style({
  display: 'flex',
  justifyContent: 'flex-end',
});
export const menuSetButton = style([
  skeletonBone,
  { height: '1.75rem', width: '5rem' },
]);

export const carousel = style([
  scrollbarHide,
  gutterX,
  {
    display: 'flex',
    gap: '0.625rem',
    overflowX: 'hidden',
    paddingTop: '0.625rem',
    paddingBottom: '2.25rem',
  },
]);

export const carouselCard = style([
  pulse,
  {
    display: 'flex',
    width: '293px',
    flexShrink: 0,
    flexDirection: 'column',
    gap: '25px',
    borderRadius: '0.5rem',
    border: `1px solid ${vars.color.grey100}`,
    backgroundColor: '#fff',
    paddingInline: '1.25rem',
    paddingTop: '1.25rem',
    paddingBottom: '2.75rem',
  },
]);

export const carouselBody = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.625rem',
});

export const carouselHeader = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '1.5rem',
});

export const carouselProfile = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.125rem',
});

export const carouselNickname = style([
  skeletonBone,
  { height: '19px', width: '3rem' },
]);
export const carouselDate = style([
  skeletonBone,
  { marginTop: '0.125rem', height: '18px', width: '4rem' },
]);
export const carouselRating = style([
  skeletonBone,
  { height: '1.75rem', width: '2.5rem' },
]);

export const carouselContent = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
});

export const carouselTitle = style([
  skeletonBone,
  { height: '19px', width: '6rem' },
]);

export const carouselLines = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
});

export const carouselLineFull = style([
  skeletonBone,
  { height: '21px', width: '100%' },
]);
export const carouselLineShort = style([
  skeletonBone,
  { height: '21px', width: '75%' },
]);

export const chipRow = style({ display: 'flex', gap: '0.375rem' });

export const chip = style({
  height: '26px',
  width: '3.5rem',
  borderRadius: '9999px',
  backgroundColor: vars.color.grey100,
});
