import { style } from '@vanilla-extract/css';

import { media, shadow, vars } from '@/shared/styles';

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 60,
});

export const backdrop = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: 'rgb(0 0 0 / 0.2)',
});

export const panel = style({
  position: 'absolute',
  insetInline: 0,
  top: 0,
  borderBottomLeftRadius: '1rem',
  borderBottomRightRadius: '1rem',
  backgroundColor: '#fff',
  paddingTop: 'var(--safe-area-top)',
  paddingBottom: '1rem',
  boxShadow: shadow.lg,
});

const gutterX5 = style({
  paddingInline: '1.25rem',
  '@media': {
    [media.md]: { paddingInline: vars.spacing.gutter },
  },
});

export const form = style([gutterX5, { paddingTop: '1rem' }]);

export const field = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.625rem',
  borderRadius: '0.5rem',
  border: `2px solid ${vars.color.grey100}`,
  paddingInline: '1rem',
  paddingBlock: '0.875rem',
});

export const searchIcon = style({
  flexShrink: 0,
  color: vars.color.grey400,
});

export const input = style({
  width: '100%',
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  color: vars.color.grey900,
  selectors: {
    '&::placeholder': { color: vars.color.grey400 },
    '&:focus': { outline: 'none' },
  },
});

export const recent = style({
  display: 'flex',
  flexDirection: 'column',
});

export const recentTitle = style({
  paddingInline: '1.5rem',
  paddingBlock: '0.625rem',
  fontSize: vars.text.bodySm,
  fontWeight: 600,
  color: vars.color.grey500,
  '@media': {
    [media.md]: { paddingInline: vars.spacing.gutter },
  },
});

export const recentList = style([
  gutterX5,
  {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
]);

export const recentItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.125rem',
  borderRadius: '0.5rem',
  backgroundColor: vars.color.grey100,
  paddingBlock: '0.5rem',
  paddingRight: '0.5rem',
  paddingLeft: '0.75rem',
});

export const recentTerm = style({
  fontSize: vars.text.bodySm,
  fontWeight: 500,
  color: vars.color.grey900,
});

export const removeButton = style({ color: vars.color.grey400 });
