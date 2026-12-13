import { style } from '@vanilla-extract/css';

import { transition, vars } from '@/shared/styles';

export const feed = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.625rem',
});

export const observer = style({
  display: 'flex',
  height: '5rem',
  alignItems: 'center',
  justifyContent: 'center',
});

export const loader = style({ width: '2.5rem', height: '2.5rem' });

export const card = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  borderRadius: '1rem',
  border: `1px solid ${vars.color.grey100}`,
  backgroundColor: '#fff',
  paddingInline: '0.625rem',
  paddingBlock: '0.875rem',
  ...transition.colors,
  selectors: {
    '&:hover, &:active': { backgroundColor: vars.color.grey50 },
  },
});

export const header = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingInline: '0.125rem',
});

export const menuName = style({
  fontSize: '1rem',
  lineHeight: '1.5rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const metaRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.375rem',
  paddingInline: '0.125rem',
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
  fontWeight: 700,
  color: vars.color.grey900,
});

export const meta = style({
  fontSize: '0.75rem',
  lineHeight: '1rem',
  color: vars.color.grey500,
});

export const keywords = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.375rem',
  paddingInline: '0.125rem',
});

export const keyword = style({
  borderRadius: '9999px',
  border: `1px solid ${vars.color.grey300}`,
  paddingInline: '0.625rem',
  paddingBlock: '0.25rem',
  fontSize: '0.75rem',
  lineHeight: '1rem',
  color: vars.color.grey900,
});

export const divider = style({ borderColor: vars.color.grey100 });

export const content = style({
  whiteSpace: 'pre-wrap',
  overflowWrap: 'break-word',
  fontSize: '0.875rem',
  lineHeight: vars.leading['21'],
  color: vars.color.grey900,
});
