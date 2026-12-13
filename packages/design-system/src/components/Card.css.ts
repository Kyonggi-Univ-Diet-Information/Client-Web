import { style } from '@vanilla-extract/css';

import { vars } from '../theme.css';

const cardBase = {
  display: 'flex',
  minWidth: '15rem',
  flexShrink: 0,
  flexDirection: 'column' as const,
  gap: '0.5rem',
  overflow: 'hidden',
  borderRadius: '1rem',
  padding: '1rem',
};

export const cardDiv = style({
  ...cardBase,
  backgroundColor: `color-mix(in srgb, ${vars.color.grey100} 50%, transparent)`,
});

export const cardLink = style({
  ...cardBase,
  backgroundColor: `color-mix(in srgb, ${vars.color.grey100} 50%, transparent)`,
  transition: 'all 0.3s',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.grey100,
    },
    '&:active': {
      backgroundColor: vars.color.grey100,
    },
  },
});

export const cardHeader = style({
  fontWeight: 600,
});

export const cardContent = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
});
