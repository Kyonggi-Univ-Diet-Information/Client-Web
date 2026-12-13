import { style } from '@vanilla-extract/css';

import { vars } from '../theme.css';

export const bottomSheetContainer = style({
  position: 'fixed',
  inset: 0,
  zIndex: 60,
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'center',
});

export const bottomSheetOverlay = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.3)',
  backdropFilter: 'blur(4px)',
  border: 'none',
  cursor: 'pointer',
  padding: 0,
});

export const bottomSheetPanel = style({
  position: 'relative',
  zIndex: 10,
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  borderTopLeftRadius: '1rem',
  borderTopRightRadius: '1rem',
  backgroundColor: '#fff',
  paddingBottom: 'calc(1.5rem + var(--safe-area-bottom, 0px))',
  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  selectors: {
    '&::after': {
      content: '""',
      position: 'absolute',
      left: 0,
      right: 0,
      top: '100%',
      height: '5rem',
      backgroundColor: '#fff',
    },
  },
});

export const bottomSheetHandle = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'center',
  paddingTop: '0.75rem',
  paddingBottom: '0.25rem',
});

export const bottomSheetHandleBar = style({
  backgroundColor: vars.color.grey200,
  height: '0.25rem',
  width: '2.25rem',
  borderRadius: '9999px',
});
