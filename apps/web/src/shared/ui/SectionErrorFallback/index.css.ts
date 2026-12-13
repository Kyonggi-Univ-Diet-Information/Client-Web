import { style } from '@vanilla-extract/css';

export const sectionErrorContainer = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  paddingTop: '2rem',
  paddingBottom: '2rem',
});

export const sectionErrorMessage = style({
  fontSize: '0.875rem',
  color: '#6d717f',
});

export const sectionErrorRetryButton = style({
  fontSize: '0.75rem',
  color: '#9ea2ae',
  textDecoration: 'underline',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: 0,
});
