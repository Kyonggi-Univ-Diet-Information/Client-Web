import { style } from '@vanilla-extract/css';

import { vars } from '@/shared/styles';

export const userContainer = style({
  gap: 0,
  backgroundColor: vars.color.grey100,
});

export const subPageContainer = style({
  backgroundColor: vars.color.grey75,
});
