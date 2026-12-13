import { style } from '@vanilla-extract/css';

import { componentsLayer, lineClamp, truncate, vars } from '@/shared/styles';

export const card = style({
  '@layer': {
    [componentsLayer]: {
      display: 'flex',
      flexDirection: 'column',
      gap: '25px',
      borderRadius: '0.5rem',
      border: `1px solid ${vars.color.grey100}`,
      backgroundColor: '#fff',
      paddingInline: '1.25rem',
      paddingTop: '1.25rem',
      paddingBottom: '2.75rem',
    },
  },
});

export const body = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.625rem',
});

export const header = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '1.5rem',
});

export const profile = style({
  display: 'flex',
  minWidth: 0,
  flexDirection: 'column',
  gap: '0.125rem',
});

export const nickname = style({
  fontSize: vars.text.bodySm,
  lineHeight: vars.leading['19'],
  fontWeight: 600,
  letterSpacing: vars.tracking.tight2,
  color: vars.color.grey900,
});

export const date = style({
  fontSize: '0.75rem',
  lineHeight: vars.leading['21'],
  fontWeight: 500,
  letterSpacing: vars.tracking.tight3,
  color: vars.color.grey500,
});

export const rating = style({
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  gap: '0.125rem',
});

export const ratingText = style({
  fontSize: '1.25rem',
  lineHeight: '1.75rem',
  fontWeight: 500,
  letterSpacing: vars.tracking.tight6,
  color: vars.color.grey900,
});

export const text = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
});

export const menu = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.375rem',
  lineHeight: vars.leading['19'],
  fontWeight: 600,
  letterSpacing: vars.tracking.tight2,
  color: vars.color.grey900,
});

export const menuName = truncate;

export const content = style({
  ...lineClamp(2),
  lineHeight: vars.leading['21'],
  fontWeight: 500,
  letterSpacing: vars.tracking.tight3,
  overflowWrap: 'break-word',
  whiteSpace: 'pre-wrap',
  color: vars.color.grey500,
});

export const images = style({
  display: 'flex',
  gap: '0.25rem',
});

export const imageItem = style({
  width: '84px',
  height: '84px',
  flexShrink: 0,
  backgroundColor: vars.color.grey300,
});

export const image = style({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});
