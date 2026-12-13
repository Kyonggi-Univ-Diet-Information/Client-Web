import { style } from '@vanilla-extract/css';

import { media, vars } from '@/shared/styles';

export const container = style({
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
});

export const summary = style({
  display: 'flex',
  height: '100%',
  width: '72px',
  flexDirection: 'column',
  justifyContent: 'center',
});

export const summaryInner = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.375rem',
});

export const average = style({
  fontSize: vars.text.titleLg,
  lineHeight: vars.leading['38'],
  fontWeight: 600,
  color: vars.color.grey900,
});

export const stars = style({
  display: 'flex',
  alignItems: 'center',
});

export const starFilled = style({
  fill: vars.color.primary500,
  color: vars.color.primary500,
});

export const starEmpty = style({
  fill: vars.color.grey200,
  color: vars.color.grey200,
});

export const distribution = style({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  gap: '0.25rem',
});

export const row = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
});

export const label = style({
  width: '1.5rem',
  flexShrink: 0,
  fontSize: '0.75rem',
  lineHeight: '1rem',
  fontWeight: 500,
  color: vars.color.grey900,
});

export const bar = style({
  height: '0.25rem',
  flex: '1 1 0%',
  overflow: 'hidden',
  borderRadius: '9999px',
  backgroundColor: vars.color.grey200,
});

export const barFill = style({
  height: '100%',
  borderRadius: '9999px',
  backgroundColor: vars.color.primary500,
});

export const count = style({
  width: '1rem',
  flexShrink: 0,
  fontSize: '0.75rem',
  lineHeight: '1rem',
  fontWeight: 500,
  color: vars.color.grey400,
});
