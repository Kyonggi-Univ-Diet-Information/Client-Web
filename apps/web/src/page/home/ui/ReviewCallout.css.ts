import { style } from '@vanilla-extract/css';

import { transition, vars } from '@/shared/styles';

export const button = style({
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderRadius: '1rem',
  border: `1px solid ${vars.color.grey100}`,
  backgroundColor: '#fff',
  padding: '1rem',
  textAlign: 'left',
  ...transition.colors,
  selectors: {
    '&:active': { backgroundColor: vars.color.grey50 },
  },
});

export const chevron = style({
  flexShrink: 0,
  color: vars.color.grey400,
});
