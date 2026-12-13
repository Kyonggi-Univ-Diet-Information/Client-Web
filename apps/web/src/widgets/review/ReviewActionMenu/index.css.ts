import { style } from '@vanilla-extract/css';

import { palette, vars } from '@/shared/styles';

export const trigger = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0.125rem',
  selectors: {
    '&:active': { transform: 'scale(0.95)' },
  },
});

export const triggerIcon = style({
  width: '1.25rem',
  height: '1.25rem',
  color: vars.color.grey400,
});

export const sheet = style({
  display: 'flex',
  flexDirection: 'column',
  paddingInline: '1.25rem',
  paddingBlock: '1rem',
});

const actionBase = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.625rem',
  backgroundColor: vars.color.grey100,
  paddingInline: '1.25rem',
  paddingBlock: '1rem',
});

export const actionSingle = style([actionBase, { borderRadius: '1rem' }]);

export const actionTop = style([
  actionBase,
  { borderTopLeftRadius: '1rem', borderTopRightRadius: '1rem' },
]);

export const actionBottom = style([
  actionBase,
  { borderBottomLeftRadius: '1rem', borderBottomRightRadius: '1rem' },
]);

const icon = style({ width: '1.25rem', height: '1.25rem' });

export const dangerIcon = style([icon, { color: vars.color.danger }]);
export const defaultIcon = style([icon, { color: vars.color.grey900 }]);
export const reportIcon = style({
  width: '1.375rem',
  height: '1.375rem',
  color: vars.color.danger,
});

const actionLabel = style({
  fontSize: '1.125rem',
  lineHeight: '1.75rem',
  letterSpacing: '-0.48px',
});

export const dangerLabel = style([actionLabel, { color: vars.color.danger }]);
export const defaultLabel = style([actionLabel, { color: vars.color.grey900 }]);

export const reasons = style({
  display: 'flex',
  maxHeight: '300px',
  flexDirection: 'column',
  gap: '0.5rem',
  overflowY: 'auto',
});

export const reasonPending = style({ opacity: 0.5 });

export const footer = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '0.5rem',
});

const footerButton = style({
  borderRadius: '0.75rem',
  paddingInline: '1rem',
  paddingBlock: '0.5rem',
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 500,
  selectors: {
    '&:disabled': { opacity: 0.5 },
  },
});

export const cancelButton = style([
  footerButton,
  {
    color: vars.color.grey700,
    selectors: {
      '&:hover': { backgroundColor: vars.color.grey100 },
    },
  },
]);

export const reportButton = style([
  footerButton,
  {
    backgroundColor: palette.red500,
    color: '#fff',
    selectors: {
      '&:hover': { backgroundColor: palette.red600 },
    },
  },
]);
