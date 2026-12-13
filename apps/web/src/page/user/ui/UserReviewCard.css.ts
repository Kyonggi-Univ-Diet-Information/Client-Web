import { style } from '@vanilla-extract/css';

import { vars } from '@/shared/styles';

export const card = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  borderRadius: '1rem',
  backgroundColor: '#fff',
  paddingInline: '0.625rem',
  paddingBlock: '0.875rem',
});

export const cardCompact = style([card, { gap: '0.625rem' }]);

export const action = style({
  position: 'absolute',
  top: '0.875rem',
  right: '0.875rem',
});

export const header = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
});

export const titleGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.375rem',
});

export const titleRow = style({
  display: 'flex',
  alignItems: 'center',
  paddingInline: '0.125rem',
});

export const foodName = style({
  fontSize: '1rem',
  fontWeight: 600,
  lineHeight: vars.leading['21'],
  letterSpacing: vars.tracking.tight5,
  color: vars.color.grey900,
});

export const metaRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.375rem',
  paddingInline: '0.125rem',
});

export const stars = style({
  display: 'flex',
  alignItems: 'center',
});

export const ratingGroup = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.125rem',
});

export const starFilled = style({
  fill: vars.color.primary500,
  color: vars.color.primary500,
});

export const starEmpty = style({
  fill: vars.color.grey200,
  color: vars.color.grey200,
});

export const ratingText = style({
  fontSize: '0.875rem',
  fontWeight: 700,
  lineHeight: vars.leading['21'],
  color: vars.color.grey900,
});

export const meta = style({
  fontSize: vars.text.bodySm,
  lineHeight: vars.leading['18'],
  color: vars.color.grey500,
});

export const keywords = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.375rem',
  overflowX: 'auto',
  paddingInline: '0.125rem',
});

export const keyword = style({
  flexShrink: 0,
  borderRadius: '9999px',
  border: `1px solid ${vars.color.grey300}`,
  paddingInline: '0.625rem',
  paddingBlock: '0.25rem',
  fontSize: vars.text.bodySm,
  lineHeight: vars.leading['18'],
  color: vars.color.grey900,
});

export const body = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  paddingInline: '0.125rem',
});

export const divider = style({
  borderColor: vars.color.grey200,
});

export const content = style({
  fontSize: '0.875rem',
  lineHeight: vars.leading['21'],
  letterSpacing: vars.tracking.tight3,
  color: vars.color.grey900,
});

export const footer = style({
  display: 'flex',
  justifyContent: 'flex-end',
});
