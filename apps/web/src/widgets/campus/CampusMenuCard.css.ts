import { style } from '@vanilla-extract/css';

import { gutterX, vars } from '@/shared/styles';

export const card = style([
  gutterX,
  {
    display: 'flex',
    gap: '0.75rem',
    borderTop: `1px solid ${vars.color.grey100}`,
    paddingBlock: '0.875rem',
  },
]);

export const image = style({
  width: '116px',
  height: '116px',
  borderRadius: '0.5rem',
});

export const info = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.375rem',
  paddingInline: '0.25rem',
});

export const titleGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
});

export const column = style({
  display: 'flex',
  flexDirection: 'column',
});

export const name = style({
  fontSize: '1rem',
  lineHeight: '1.5rem',
  fontWeight: 500,
  color: vars.color.grey900,
});

export const location = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.125rem',
  fontSize: vars.text.bodySm,
  color: vars.color.grey500,
});

export const locationItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.125rem',
});

export const price = style({
  fontSize: '1.125rem',
  lineHeight: '1.75rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const meta = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.625rem',
});

export const rating = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.125rem',
});

export const star = style({
  fill: vars.color.primary500,
  color: vars.color.primary500,
});

export const ratingText = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 600,
  color: vars.color.grey600,
});

export const reviewText = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  color: vars.color.grey600,
});

export const reviewCount = style({ fontWeight: 600 });
