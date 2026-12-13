import { style } from '@vanilla-extract/css';

import { componentsLayer, vars } from '@/shared/styles';

export const list = style({
  '@layer': {
    [componentsLayer]: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.375rem',
    },
  },
});

export const chip = style({
  borderRadius: '9999px',
  backgroundColor: vars.color.grey50,
  paddingInline: '0.625rem',
  paddingBlock: '0.25rem',
  fontSize: '0.75rem',
  lineHeight: vars.leading['18'],
  color: vars.color.grey600,
});
