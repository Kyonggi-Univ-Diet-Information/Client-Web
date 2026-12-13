import { style } from '@vanilla-extract/css';

import { media, vars } from '@/shared/styles';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  paddingTop: '0.625rem',
});

export const profile = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: '0.75rem',
  backgroundColor: '#fff',
  paddingTop: '0.625rem',
  paddingRight: '1.25rem',
  paddingBottom: '1.25rem',
  '@media': {
    [media.md]: { paddingRight: vars.spacing.gutter },
  },
});

export const name = style({
  fontSize: '1.25rem',
  lineHeight: '1.75rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const email = style({
  fontSize: '1rem',
  lineHeight: '1.5rem',
  fontWeight: 600,
  color: vars.color.grey500,
});

export const stats = style({
  display: 'flex',
  gap: '0.625rem',
  borderTop: `1px solid ${vars.color.grey200}`,
  backgroundColor: '#fff',
  paddingInline: '1.25rem',
  paddingTop: '18px',
  paddingBottom: '1.5rem',
  '@media': {
    [media.md]: { paddingInline: vars.spacing.gutter },
  },
});

export const stat = style({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  gap: '0.125rem',
  '@media': {
    [media.lg]: { width: '110px', flex: 'none' },
  },
});

export const statLabel = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const statCount = style({
  paddingInline: '0.125rem',
  fontSize: '3rem',
  lineHeight: 1.5,
  color: vars.color.grey900,
});

export const menu = style({
  marginInline: '1rem',
  marginTop: '0.875rem',
  display: 'flex',
  flexDirection: 'column',
  borderRadius: '14px',
  backgroundColor: '#fff',
  paddingBlock: '0.5rem',
  '@media': {
    [media.md]: { marginInline: vars.spacing.gutter },
  },
});

export const menuTitle = style({
  paddingInline: '0.875rem',
  paddingBlock: '0.375rem',
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const row = style({
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingInline: '0.875rem',
  paddingBlock: '0.625rem',
  textAlign: 'start',
});

export const rowLabel = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.625rem',
  fontSize: '1rem',
  lineHeight: '1.5rem',
  color: vars.color.grey900,
});

export const rowArrow = style({ width: '1.25rem', height: '1.25rem' });
