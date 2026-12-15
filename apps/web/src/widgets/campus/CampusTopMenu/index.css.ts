import { style } from '@vanilla-extract/css';

import { fontTossFace, transition, truncate, vars } from '@/shared/styles';

export const empty = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '0.5rem',
  paddingBlock: '2.5rem',
  color: vars.color.grey400,
});

export const emptyEmoji = style([
  fontTossFace,
  { fontSize: '1.875rem', lineHeight: '2.25rem' },
]);

export const emptyText = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 500,
});

export const list = style({
  display: 'flex',
  flexDirection: 'column',
});

export const card = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  ...transition.colors,
  selectors: {
    '&:hover, &:active': { backgroundColor: vars.color.grey50 },
  },
});

export const image = style({
  width: '3rem',
  height: '3rem',
  flexShrink: 0,
  borderRadius: '0.25rem',
});

export const body = style({
  display: 'flex',
  flex: '1 1 0%',
  alignItems: 'center',
  justifyContent: 'space-between',
  overflow: 'hidden',
  borderBottom: `1px solid ${vars.color.grey100}`,
  paddingBlock: '0.625rem',
});

export const main = style({
  display: 'flex',
  minWidth: 0,
  flex: '1 1 0%',
  alignItems: 'center',
  gap: '0.625rem',
});

export const rank = style({
  width: '1rem',
  flexShrink: 0,
  textAlign: 'center',
  fontSize: '1rem',
  lineHeight: '1.5rem',
  fontWeight: 700,
  color: vars.color.grey900,
});

export const text = style({
  display: 'flex',
  minWidth: 0,
  flex: '1 1 0%',
  flexDirection: 'column',
  gap: '1px',
});

export const name = style([
  truncate,
  {
    fontSize: '1rem',
    lineHeight: '1.5rem',
    fontWeight: 500,
    color: vars.color.grey900,
  },
]);

export const meta = style({
  fontSize: '0.75rem',
  lineHeight: '1rem',
  color: vars.color.grey400,
});

export const chevron = style({
  width: '1.5rem',
  height: '1.5rem',
  flexShrink: 0,
  color: vars.color.grey400,
  marginRight: 16,
});
