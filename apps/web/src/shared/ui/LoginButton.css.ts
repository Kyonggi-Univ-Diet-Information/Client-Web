import { style } from '@vanilla-extract/css';

export const loginButtonStyle = style({
  height: '3.5rem',
  width: '100%',
  borderRadius: '1rem',
  border: 'none',
  fontSize: '1rem',
  fontWeight: 600,
  transition: 'all 0.15s',
  selectors: {
    '&:active': {
      transform: 'scale(0.98)',
    },
  },
});
