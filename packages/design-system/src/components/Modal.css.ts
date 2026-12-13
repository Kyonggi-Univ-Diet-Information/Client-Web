import { style } from '@vanilla-extract/css';

import { vars } from '../theme.css';

export const modalContainer = style({
  position: 'fixed',
  inset: 0,
  zIndex: 60,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const modalOverlay = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.3)',
  backdropFilter: 'blur(4px)',
  border: 'none',
  padding: 0,
  cursor: 'pointer',
  selectors: {
    '&:disabled': {
      pointerEvents: 'none',
      opacity: 0.5,
    },
  },
});

export const modalOverlayLink = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.3)',
  backdropFilter: 'blur(4px)',
});

export const modalPanel = style({
  position: 'relative',
  zIndex: 10,
  marginLeft: '1rem',
  marginRight: '1rem',
  width: '100%',
  maxWidth: '28rem',
  borderRadius: '1rem',
  backgroundColor: '#fff',
  padding: '1.5rem',
  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
});

export const modalPanelContent = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

export const modalCloseButton = style({
  position: 'absolute',
  top: '1rem',
  right: '1rem',
  display: 'flex',
  width: '2rem',
  height: '2rem',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '9999px',
  backgroundColor: vars.color.grey100,
  color: vars.color.grey500,
  border: 'none',
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.grey200,
    },
    '&:disabled': {
      opacity: 0.5,
    },
  },
});

export const modalCloseLink = style({
  position: 'absolute',
  top: '1rem',
  right: '1rem',
  display: 'flex',
  width: '2rem',
  height: '2rem',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '9999px',
  backgroundColor: vars.color.grey100,
  color: vars.color.grey500,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.grey200,
    },
  },
});

export const modalHeaderEl = style({
  display: 'flex',
  flexDirection: 'column',
});

export const modalHeaderTitle = style({
  fontWeight: 600,
});

export const modalHeaderSubtitle = style({
  fontSize: '0.875rem',
  color: vars.color.grey600,
});

export const modalFooterEl = style({
  display: 'flex',
  justifyContent: 'flex-end',
});
