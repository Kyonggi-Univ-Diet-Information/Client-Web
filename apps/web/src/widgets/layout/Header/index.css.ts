import { style, styleVariants } from '@vanilla-extract/css';

import {
  fontGyeonggiTitleBold,
  media,
  transition,
  vars,
} from '@/shared/styles';

export const mobileHeader = style({
  display: 'flex',
  cursor: 'pointer',
  alignItems: 'baseline',
  gap: '0.5rem',
  selectors: {
    '&:focus': { outline: 'none' },
  },
  '@media': {
    [media.lg]: { display: 'none' },
  },
});

export const logo = style([
  fontGyeonggiTitleBold,
  {
    fontSize: '1.25rem',
    lineHeight: '1.75rem',
    fontWeight: 700,
  },
]);

export const header = style({
  position: 'fixed',
  top: 0,
  zIndex: 50,
  width: '100%',
  backgroundColor: '#fff',
  paddingTop: 'var(--safe-area-top)',
});

export const headerHome = style({
  backgroundColor: `color-mix(in oklab, ${vars.color.grey100} 70%, transparent)`,
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
});

export const inner = style({
  position: 'relative',
  display: 'flex',
  height: '4rem',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingInline: '1rem',
  '@media': {
    [media.md]: { paddingInline: vars.spacing.gutter },
    [media.lg]: { marginInline: 'auto', maxWidth: '1180px' },
  },
});

export const appBarTitle = style({
  pointerEvents: 'none',
  position: 'absolute',
  left: '50%',
  transform: 'translateX(-50%)',
  whiteSpace: 'nowrap',
  fontSize: '1.125rem',
  fontWeight: 600,
  lineHeight: '26px',
  letterSpacing: '-0.36px',
  color: vars.color.grey900,
  '@media': {
    [media.lg]: { display: 'none' },
  },
});

export const actions = style({
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
});

export const searchButton = style({
  cursor: 'pointer',
  ...transition.transform,
  selectors: {
    '&:hover': { transform: 'scale(1.1)' },
  },
});

export const searchIcon = style({ color: vars.color.grey700 });

export const desktopNav = style({
  display: 'none',
  alignItems: 'center',
  gap: '2.5rem',
  '@media': {
    [media.lg]: { display: 'flex' },
  },
});

export const navList = style({
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem',
});

const navLinkBase = style({
  fontSize: vars.text.body,
  fontWeight: 600,
  ...transition.colors,
  selectors: {
    '&:hover': { color: vars.color.grey900 },
  },
});

export const navLink = styleVariants({
  active: [navLinkBase, { color: vars.color.grey900 }],
  inactive: [navLinkBase, { color: vars.color.grey400 }],
});
