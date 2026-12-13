import { style } from '@vanilla-extract/css';

export const column = style({
  display: 'flex',
  flexDirection: 'column',
});

export const observer = style({
  display: 'flex',
  height: '5rem',
  justifyContent: 'center',
  paddingBlock: '2rem',
});
