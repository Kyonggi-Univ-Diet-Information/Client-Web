import { style, styleVariants } from '@vanilla-extract/css';

import { transition, vars } from '@/shared/styles';

export const button = style({
  gap: '0.1875rem',
  borderRadius: '0.375rem',
  border: `1px solid ${vars.color.grey200}`,
  backgroundColor: '#fff',
  paddingInline: '0.625rem',
  ...transition.all,
  selectors: {
    '&:hover': { backgroundColor: vars.color.grey50 },
    '&:active': { transform: 'scale(0.95)' },
  },
});

const labelBase = style({
  fontSize: vars.text.bodySm,
  fontWeight: 500,
});

export const label = styleVariants({
  liked: [labelBase, { color: vars.color.grey900 }],
  default: [labelBase, { color: vars.color.grey500 }],
});

export const count = style({
  fontSize: vars.text.bodySm,
  fontWeight: 500,
  color: vars.color.grey900,
  fontVariantNumeric: 'tabular-nums',
});
