import { style } from '@vanilla-extract/css';

import { gutterX, shadow, vars, withSafeTop } from '@/shared/styles';

export const container = style({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  gap: '1rem',
});

export const tabsWrapper = style([
  gutterX,
  {
    position: 'sticky',
    top: withSafeTop('4rem'),
    zIndex: 10,
    backgroundColor: '#fff',
  },
]);

export const tabs = style({
  position: 'relative',
  zIndex: 1,
});

export const tabsBorder = style({
  position: 'absolute',
  right: 0,
  bottom: 0,
  left: 0,
  zIndex: 0,
  height: '0.125rem',
  width: '100vw',
  backgroundColor: 'oklch(92.8% 0.006 264.531)',
});

export const empty = style({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.75rem',
});

export const emptyText = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const emptyAction = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.25rem',
  borderRadius: '9999px',
  backgroundColor: vars.color.kakaoLabel,
  paddingBlock: '0.75rem',
  paddingRight: '0.5rem',
  paddingLeft: '0.75rem',
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 600,
  color: '#fff',
  boxShadow: shadow.md,
});

export const list = style([
  gutterX,
  {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
]);
