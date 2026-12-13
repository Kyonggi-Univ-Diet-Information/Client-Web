import { style } from '@vanilla-extract/css';

import { componentsLayer, media, vars } from '@/shared/styles';

export const header = style({
  '@layer': {
    [componentsLayer]: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingInline: '1rem',
      '@media': {
        [media.md]: { paddingInline: vars.spacing.gutter },
      },
    },
  },
});

export const total = style({
  fontSize: vars.text.bodySm,
  color: vars.color.grey500,
});

export const totalCount = style({
  fontWeight: 600,
  color: vars.color.grey900,
});

export const sortLink = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.25rem',
  paddingBlock: '0.25rem',
  fontSize: vars.text.bodySm,
  fontWeight: 500,
  color: vars.color.grey700,
});

export const sortIcon = style({ color: vars.color.grey500 });
