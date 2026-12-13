import { style } from '@vanilla-extract/css';

import { coloredShadowLg, fontGyeonggiTitleBold, vars } from '@/shared/styles';

export const fallbackMain = style({
  position: 'relative',
  inset: 0,
  display: 'flex',
  height: '100vh',
  width: '100%',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  backgroundColor: vars.color.grey50,
});

export const content = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
});

export const messageView = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  rowGap: '1.5rem',
});

export const heading = style({
  marginBottom: '0.5rem',
  fontSize: '1.5rem',
  lineHeight: '2rem',
  fontWeight: 700,
  letterSpacing: '-0.025em',
  color: vars.color.grey900,
});

export const message = style({
  fontSize: '0.875rem',
  lineHeight: 1.625,
  textWrap: 'balance',
  color: vars.color.grey500,
});

export const fullWidth = style({ width: '100%' });

export const homeButton = style({
  width: '100%',
  borderRadius: '1rem',
  paddingBlock: '1.5rem',
  fontWeight: 600,
});

export const homeButtonShadow = style({
  boxShadow: coloredShadowLg('oklch(95.4% 0.038 75.164)'),
});

export const loadingView = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  rowGap: '1rem',
  paddingBlock: '2rem',
});

export const loadingText = style({
  fontWeight: 500,
  color: vars.color.grey500,
});

export const logo = style({
  marginBottom: '1.5rem',
  display: 'flex',
  width: '4rem',
  height: '4rem',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '1rem',
  backgroundColor: vars.color.primary500,
  boxShadow: coloredShadowLg('oklch(90.1% 0.076 70.697)'),
});

export const logoText = style([
  fontGyeonggiTitleBold,
  {
    fontSize: '1.25rem',
    lineHeight: '1.75rem',
    color: '#fff',
  },
]);
