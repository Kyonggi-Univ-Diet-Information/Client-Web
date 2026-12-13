import { vars } from '@kiryong/design-system/theme';
import { globalStyle, keyframes, style } from '@vanilla-extract/css';

import { media } from './tokens';

export const scrollbarHide = style({
  msOverflowStyle: 'none',
  scrollbarWidth: 'none',
});

globalStyle(`${scrollbarHide}::-webkit-scrollbar`, {
  display: 'none',
});

export const fontGyeonggiTitleBold = style({
  fontFamily: 'var(--font-gyeonggiTitleBold)',
});

export const fontTossFace = style({
  fontFamily: 'var(--font-tossFace)',
});

export const srOnly = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  borderWidth: 0,
});

const pulseKeyframes = keyframes({
  '50%': { opacity: 0.5 },
});

export const pulse = style({
  animation: `${pulseKeyframes} 2s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
});

const spinKeyframes = keyframes({
  to: { transform: 'rotate(360deg)' },
});

export const spin = style({
  animation: `${spinKeyframes} 1s linear infinite`,
});

export const truncate = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const skeletonBone = style({
  backgroundColor: vars.color.grey100,
  borderRadius: '0.375rem',
});

export const gutterX = style({
  paddingInline: '1rem',
  '@media': {
    [media.md]: { paddingInline: vars.spacing.gutter },
  },
});

export const menuGrid = style({
  display: 'flex',
  flexDirection: 'column',
  '@media': {
    [media.md]: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: '1rem',
    },
  },
});
