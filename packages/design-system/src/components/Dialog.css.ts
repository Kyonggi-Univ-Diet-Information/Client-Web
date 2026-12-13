import { style } from '@vanilla-extract/css';

import { vars } from '../theme.css';

export const dialogContainer = style({
  position: 'fixed',
  inset: 0,
  zIndex: 60,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const dialogOverlay = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.3)',
  border: 'none',
  cursor: 'pointer',
  padding: 0,
  selectors: {
    '&:disabled': {
      pointerEvents: 'none',
    },
  },
});

export const dialogPanel = style({
  position: 'relative',
  zIndex: 10,
  display: 'flex',
  width: '264px',
  flexDirection: 'column',
  gap: '15px',
  borderRadius: '1rem',
  backgroundColor: '#fff',
  paddingLeft: '18px',
  paddingRight: '18px',
  paddingTop: '1.25rem',
  paddingBottom: '1.25rem',
});

export const dialogTextGroup = style({
  color: vars.color.grey900,
  display: 'flex',
  flexDirection: 'column',
  gap: '3px',
});

export const dialogTitle = style({
  fontSize: '1.25rem',
  lineHeight: '1.75rem',
  fontWeight: 600,
  letterSpacing: '-0.48px',
});

export const dialogDescription = style({
  fontSize: '1rem',
  lineHeight: '1.5rem',
  letterSpacing: '-0.32px',
});

export const dialogActions = style({
  display: 'flex',
  gap: '0.5rem',
});

export const dialogCancelButton = style({
  flex: 1,
  borderRadius: '0.5rem',
  paddingTop: '9px',
  paddingBottom: '9px',
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 500,
  backgroundColor: vars.color.grey100,
  color: vars.color.grey700,
  border: 'none',
  cursor: 'pointer',
  selectors: {
    '&:disabled': {
      opacity: 0.5,
    },
  },
});

export const dialogConfirmButton = style({
  flex: 1,
  borderRadius: '0.5rem',
  paddingTop: '9px',
  paddingBottom: '9px',
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 500,
  backgroundColor: vars.color.grey900,
  color: '#fff',
  border: 'none',
  cursor: 'pointer',
  selectors: {
    '&:disabled': {
      opacity: 0.5,
    },
  },
});
