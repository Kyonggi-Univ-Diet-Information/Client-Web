import { style } from '@vanilla-extract/css';

import { gutterX, vars } from '@/shared/styles';

export const container = style([
  gutterX,
  {
    display: 'flex',
    gap: '0.75rem',
    borderTop: `1px solid ${vars.color.grey100}`,
    paddingBlock: '0.875rem',
  },
]);

export const image = style({
  width: '116px',
  height: '116px',
  borderRadius: '0.5rem',
});

export const body = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.375rem',
  paddingInline: '0.25rem',
});

export const title = style({ height: '1.25rem', width: '7rem' });
export const meta = style({ height: '1rem', width: '5rem' });
export const price = style({ height: '1.5rem', width: '4rem' });
