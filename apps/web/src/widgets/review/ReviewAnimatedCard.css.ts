import { style } from '@vanilla-extract/css';

import { componentsLayer } from '@/shared/styles';

export const card = style({
  '@layer': {
    [componentsLayer]: { display: 'flex' },
  },
});
