import { style } from '@vanilla-extract/css';

import { vars } from '../../styles';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '2rem',
});

export const title = style({
  marginBottom: '1rem',
  fontSize: '1.25rem',
  lineHeight: '1.75rem',
  fontWeight: 700,
  color: 'oklch(57.7% 0.245 27.325)',
});

export const details = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  color: vars.color.grey600,
});

export const summary = style({ cursor: 'pointer' });

export const stack = style({
  marginTop: '0.5rem',
  overflow: 'auto',
  borderRadius: '0.25rem',
  backgroundColor: vars.color.grey100,
  padding: '1rem',
  fontSize: '0.75rem',
  lineHeight: '1rem',
});

export const retryButton = style({
  marginTop: '1rem',
  borderRadius: '0.25rem',
  backgroundColor: 'oklch(62.3% 0.214 259.815)',
  paddingInline: '1rem',
  paddingBlock: '0.5rem',
  color: '#fff',
  selectors: {
    '&:hover': { backgroundColor: 'oklch(54.6% 0.245 262.881)' },
  },
});
