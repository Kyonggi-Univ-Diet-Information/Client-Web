import { style, styleVariants } from '@vanilla-extract/css';

import { media, vars } from '@/shared/styles';

export const nav = style({
  position: 'fixed',
  bottom: 0,
  zIndex: 50,
  display: 'grid',
  width: '100%',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  alignItems: 'center',
  justifyItems: 'center',
  borderTop: `1px solid ${vars.color.grey50}`,
  backgroundColor: 'rgb(255 255 255 / 0.7)',
  paddingInline: '23px',
  paddingBottom: 'var(--safe-area-bottom)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  selectors: {
    'html[data-native-inset=ios] &': { paddingBottom: '1.5rem' },
    'html[data-native-ios] &': { paddingBottom: '1.5rem' },
  },
  '@media': {
    [media.lg]: { display: 'none' },
  },
});

export const hidden = style({ display: 'none' });

export const item = style({
  display: 'flex',
  height: '3.5rem',
  width: '5rem',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.25rem',
});

export const tone = styleVariants({
  active: { color: vars.color.grey900 },
  inactive: { color: vars.color.grey400 },
});

export const navIcon = style({ width: '1.5rem', height: '1.5rem' });

export const label = style({
  fontSize: '0.75rem',
  lineHeight: '1rem',
  fontWeight: 500,
});
