import { style } from '@vanilla-extract/css';

import { gutterX, vars } from '@/shared/styles';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  paddingBottom: '7rem',
});

export const countHeader = style([
  gutterX,
  {
    borderTop: `6px solid ${vars.color.grey100}`,
    paddingBlock: '1rem',
  },
]);

export const countTitle = style({
  fontSize: '1.125rem',
  lineHeight: '1.75rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const filterRow = style([
  gutterX,
  {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBlock: '0.5rem',
  },
]);

export const sortLink = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.25rem',
  paddingBlock: '0.25rem',
  fontSize: vars.text.bodySm,
  fontWeight: 500,
  color: vars.color.grey500,
});

export const sortIcon = style({ color: vars.color.grey500 });
