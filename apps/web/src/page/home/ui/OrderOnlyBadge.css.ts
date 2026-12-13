import { style } from '@vanilla-extract/css';

export const badge = style({
  position: 'relative',
  height: '31px',
  width: '109px',
});

export const shape = style({
  position: 'absolute',
  inset: 0,
});

export const label = style({
  position: 'absolute',
  top: '3px',
  left: 0,
  right: 0,
  textAlign: 'center',
  fontSize: '0.75rem',
  fontWeight: 500,
  lineHeight: 1.5,
  letterSpacing: '-0.2px',
  color: '#cc5125',
});
