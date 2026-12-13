import { style } from '@vanilla-extract/css';

import { vars } from '../theme.css';

export const avatarRoot = style({
  position: 'relative',
  display: 'flex',
  width: '2rem',
  height: '2rem',
  flexShrink: 0,
  overflow: 'hidden',
  borderRadius: '9999px',
});

export const avatarImage = style({
  aspectRatio: '1 / 1',
  width: '100%',
  height: '100%',
});

export const avatarFallback = style({
  display: 'flex',
  width: '100%',
  height: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '9999px',
  backgroundColor: vars.color.grey100,
});
