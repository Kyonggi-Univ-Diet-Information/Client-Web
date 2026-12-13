import { style } from '@vanilla-extract/css';

export const container = style({
  marginInline: 'auto',
  display: 'flex',
  height: '100dvh',
  width: '100%',
  maxWidth: '28rem',
  flexDirection: 'column',
  overflow: 'hidden',
  backgroundColor: '#fff',
});

export const menuImage = style({
  height: '94px',
  width: '90px',
  flexShrink: 0,
  borderRadius: 0,
});
