import { style } from '@vanilla-extract/css';

import { palette, vars } from '@/shared/styles';

export const body = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

export const actions = style({
  display: 'flex',
  width: '100%',
  gap: '0.5rem',
});

export const actionButton = style({
  height: '3rem',
  flex: '1 1 0%',
  borderRadius: '0.75rem',
});

export const revokeButton = style([
  actionButton,
  {
    border: 'none',
    backgroundColor: palette.red500,
    selectors: {
      '&:hover': { backgroundColor: palette.red600 },
    },
  },
]);

export const description = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  color: vars.color.grey600,
});

export const reasons = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
});

export const confirm = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

export const warningBox = style({
  borderRadius: '1rem',
  backgroundColor: palette.red50,
  padding: '1rem',
});

export const warningTitle = style({
  marginBottom: '0.5rem',
  fontSize: '1rem',
  lineHeight: '1.5rem',
  fontWeight: 600,
  color: palette.red500,
});

export const warningList = style({
  listStyle: 'disc inside',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 500,
  color: `color-mix(in oklab, ${palette.red500} 80%, transparent)`,
});

export const confirmText = style({
  paddingInline: '0.25rem',
  fontSize: vars.text.body,
  color: vars.color.grey600,
});
