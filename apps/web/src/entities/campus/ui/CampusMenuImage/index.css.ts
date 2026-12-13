import { style, styleVariants } from '@vanilla-extract/css';

import { componentsLayer } from '@/shared/styles';

export const container = style({
  '@layer': {
    [componentsLayer]: {
      position: 'relative',
      height: '100px',
      width: '100px',
      overflow: 'hidden',
      borderRadius: '0.75rem',
      selectors: {
        '&:focus': { outline: 'none' },
      },
    },
  },
});

export const skeleton = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  borderRadius: '0.75rem',
});

const imageBase = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transitionProperty: 'opacity',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '300ms',
});

export const image = styleVariants({
  loading: [imageBase, { opacity: 0 }],
  loaded: [imageBase, { opacity: 1 }],
});
