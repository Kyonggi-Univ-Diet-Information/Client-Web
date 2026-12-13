import { style } from '@vanilla-extract/css';

import {
  componentsLayer,
  media,
  pageCenterPadding,
  withSafeBottom,
  withSafeTop,
} from '@/shared/styles';

export const pageContainer = style({
  '@layer': {
    [componentsLayer]: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem',
      overflowX: 'visible',
      overflowY: 'scroll',
      paddingTop: withSafeTop('4rem'),
      paddingBottom: withSafeBottom('5rem'),
      backgroundColor: '#fff',
      msOverflowStyle: 'none',
      scrollbarWidth: 'none',
      selectors: {
        '&:focus': { outline: 'none' },
        '&::-webkit-scrollbar': { display: 'none' },
      },
      '@media': {
        [media.lg]: { paddingInline: pageCenterPadding },
      },
    },
  },
});
