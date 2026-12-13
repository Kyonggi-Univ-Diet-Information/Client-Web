import { style } from '@vanilla-extract/css';

import { transition, vars } from '@/shared/styles';

export const wrapper = style({
  position: 'fixed',
  right: '1rem',
  top: 0,
  zIndex: 51,
  paddingTop: 'var(--safe-area-top)',
});

export const inner = style({
  display: 'flex',
  height: '4rem',
  alignItems: 'center',
});

export const button = style({
  padding: '0.25rem',
  ...transition.transform,
  selectors: {
    '&:active': { transform: 'scale(0.9)' },
  },
});

export const icon = style({ color: vars.color.grey400 });
