import { style } from '@vanilla-extract/css';

import { componentsLayer, media, vars } from '@/shared/styles';

export const section = style({
  '@layer': {
    [componentsLayer]: {
      flex: '1 1 0%',
      paddingInline: '1rem',
      '@media': {
        [media.md]: { paddingInline: vars.spacing.gutter },
      },
    },
  },
});

export const content = style({ flex: '1 1 0%' });

export const animatedWrapper = style({
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  overflow: 'hidden',
});

export const noData = style({
  display: 'flex',
  width: '100%',
  alignItems: 'flex-start',
  justifyContent: 'center',
  paddingTop: '2.5rem',
  textAlign: 'center',
  color: vars.color.grey600,
});
