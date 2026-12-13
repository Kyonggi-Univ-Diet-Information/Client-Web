import { style } from '@vanilla-extract/css';

import { media } from '@/shared/styles';

export const card = style({
  '@media': {
    [media.lg]: { marginLeft: 0, marginRight: 0 },
  },
});
