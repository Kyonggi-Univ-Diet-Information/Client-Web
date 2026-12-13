import { style } from '@vanilla-extract/css';

import { gutterX, truncate, vars } from '@/shared/styles';

export const container = style([
  gutterX,
  {
    display: 'flex',
    flexDirection: 'column',
    borderTop: `6px solid ${vars.color.grey100}`,
    paddingTop: '1rem',
  },
]);

export const title = style({
  marginBottom: '1rem',
  fontSize: '1.125rem',
  lineHeight: '1.75rem',
  fontWeight: 600,
});

export const list = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.625rem',
});

export const card = style({
  display: 'flex',
  alignItems: 'flex-start',
  flexDirection: 'column',
  gap: '0.375rem',
  padding: '1rem',
  border: `1px solid ${vars.color.grey100}`,
  borderRadius: '8px',
});

export const name = style([truncate, { color: vars.color.grey900 }]);

export const description = style({
  fontSize: '0.875rem',
  lineHeight: 1.25,
  color: vars.color.grey500,
});

export const price = style({
  display: 'flex',
  width: '100%',
  justifyContent: 'flex-end',
  flexShrink: 0,
  fontSize: '1.25rem',
  lineHeight: '1.75rem',
  fontWeight: 900,
  color: vars.color.grey900,
});
