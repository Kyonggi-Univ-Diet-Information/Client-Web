import { style } from '@vanilla-extract/css';

import { vars } from '@/shared/styles';

export const empty = style({
  marginTop: '2.5rem',
  textAlign: 'center',
  fontWeight: 500,
  color: vars.color.grey500,
});
