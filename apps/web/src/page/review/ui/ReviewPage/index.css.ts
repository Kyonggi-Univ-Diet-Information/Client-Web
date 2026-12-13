import { style } from '@vanilla-extract/css';

import { gutterX, vars } from '@/shared/styles';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  paddingBottom: '2.5rem',
});

export const column = style({
  display: 'flex',
  flexDirection: 'column',
});

export const heroImage = style({
  height: '380px',
  width: '100%',
  borderRadius: 0,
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

export const menuName = style({
  fontSize: '1.125rem',
  lineHeight: '1.75rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const stars = style({
  display: 'flex',
  alignItems: 'center',
  gap: '1px',
});

export const starFilled = style({
  fill: vars.color.grey900,
  color: vars.color.grey900,
});

export const starEmpty = style({
  fill: vars.color.grey300,
  color: vars.color.grey300,
});

export const breadcrumb = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.125rem',
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  color: vars.color.grey600,
});

export const ratingText = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const price = style({
  fontSize: '1.5rem',
  lineHeight: '2rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const divider = style({
  marginTop: '1.25rem',
  borderTop: `6px solid ${vars.color.grey100}`,
});

export const countLink = style([
  gutterX,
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

export const countStar = style({
  fill: vars.color.primary500,
  color: vars.color.primary500,
});

export const averageRating = style({
  fontSize: '1.25rem',
  lineHeight: '1.75rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const countText = style({
  fontSize: '1.25rem',
  lineHeight: '1.75rem',
  color: vars.color.grey900,
});

export const countNumber = style({ fontWeight: 500 });

export const chevron = style({ color: vars.color.grey400 });
