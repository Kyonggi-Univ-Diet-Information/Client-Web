import { style } from '@vanilla-extract/css';

import { media, transition, vars } from '@/shared/styles';

export const container = style({
  minHeight: '100vh',
  padding: '2rem',
  '@media': {
    [media.lg]: {
      marginInline: 'auto',
      width: '100%',
      maxWidth: '1180px',
      paddingInline: vars.spacing.gutter,
    },
  },
});

export const content = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

export const title = style({
  fontSize: '1.5rem',
  lineHeight: '2rem',
  fontWeight: 700,
});

export const description = style({ color: vars.color.grey600 });

export const details = style({ width: '100%', maxWidth: '42rem' });

export const summary = style({
  marginBottom: '0.5rem',
  cursor: 'pointer',
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 500,
  color: vars.color.grey700,
});

export const stackBox = style({
  borderRadius: '0.5rem',
  backgroundColor: vars.color.grey100,
  padding: '1rem',
});

export const stack = style({
  overflow: 'auto',
  fontSize: '0.75rem',
  lineHeight: '1rem',
  whiteSpace: 'pre-wrap',
  color: vars.color.grey600,
});

export const actions = style({ display: 'flex', gap: '1rem' });

const actionButton = style({
  borderRadius: '0.5rem',
  paddingInline: '1.5rem',
  paddingBlock: '0.5rem',
  color: '#fff',
  ...transition.colors,
});

export const retryButton = style([
  actionButton,
  {
    backgroundColor: vars.color.primary500,
    selectors: { '&:hover': { backgroundColor: vars.color.primary500 } },
  },
]);

export const homeButton = style([
  actionButton,
  {
    backgroundColor: vars.color.grey500,
    selectors: { '&:hover': { backgroundColor: vars.color.grey600 } },
  },
]);
