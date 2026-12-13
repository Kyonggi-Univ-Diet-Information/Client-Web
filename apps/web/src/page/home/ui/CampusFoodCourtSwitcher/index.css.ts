import { style } from '@vanilla-extract/css';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.625rem',
});

export const controlWrapper = style({ position: 'relative' });

export const badge = style({
  position: 'absolute',
  bottom: '100%',
  zIndex: 10,
  marginBottom: '-1rem',
  transform: 'translateX(-50%)',
});
