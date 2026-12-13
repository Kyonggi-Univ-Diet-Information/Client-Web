import { style } from '@vanilla-extract/css';

import { gutterX, vars } from '@/shared/styles';

export const form = style([
  gutterX,
  {
    backgroundColor: '#fff',
    paddingTop: '0.625rem',
    paddingBottom: '0.375rem',
  },
]);

export const field = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.625rem',
  borderRadius: '0.5rem',
  border: `1px solid ${vars.color.grey900}`,
  backgroundColor: '#fff',
  paddingInline: '1rem',
  paddingBlock: '0.875rem',
  boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
});

export const searchIcon = style({
  flexShrink: 0,
  color: vars.color.grey900,
});

export const input = style({
  width: '100%',
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 500,
  color: vars.color.grey900,
  selectors: {
    '&::placeholder': { color: vars.color.grey400 },
    '&:focus': { outline: 'none' },
  },
});

export const clearButton = style({ flexShrink: 0 });

export const clearIcon = style({
  fill: vars.color.grey500,
  color: '#fff',
});
