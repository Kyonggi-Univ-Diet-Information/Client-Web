import { style } from '@vanilla-extract/css';

import { componentsLayer } from '../../styles';

export const container = style({
  '@layer': {
    [componentsLayer]: {
      overflow: 'hidden',
      borderRadius: '1rem',
    },
  },
});

export const ad = style({ display: 'block' });
