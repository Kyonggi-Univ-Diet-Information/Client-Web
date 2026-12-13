import { style } from '@vanilla-extract/css';

import { vars } from '@/shared/styles';

export const empty = style({
  display: 'flex',
  height: '300px',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  color: vars.color.grey600,
});

export const listHeader = style({ height: '46px' });
