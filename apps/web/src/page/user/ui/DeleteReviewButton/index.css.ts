import { style } from '@vanilla-extract/css';

import { vars } from '@/shared/styles';

export const button = style({
  borderRadius: '9999px',
  backgroundColor: vars.color.grey100,
  paddingInline: '0.625rem',
  paddingBlock: '0.25rem',
  fontSize: vars.text.bodySm,
  lineHeight: vars.leading['18'],
  color: vars.color.grey500,
});
