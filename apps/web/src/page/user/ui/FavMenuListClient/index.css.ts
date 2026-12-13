import { style, styleVariants } from '@vanilla-extract/css';

import { scrollbarHide, transition, truncate, vars } from '@/shared/styles';

export const card = style({
  display: 'flex',
  flexDirection: 'column',
  borderBottom: '1px solid #efefef',
  paddingBlock: '0.75rem',
  paddingLeft: '1rem',
  paddingRight: '0.75rem',
});

export const cardRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
});

export const image = style({
  width: '116px',
  height: '116px',
  flexShrink: 0,
  borderRadius: '0.5rem',
});

export const info = style({
  display: 'flex',
  height: '122px',
  flex: '1 1 0%',
  flexDirection: 'column',
});

export const nameRow = style({
  marginBottom: '-2px',
  display: 'flex',
  alignItems: 'center',
  gap: '0.25rem',
});

export const name = style([
  truncate,
  {
    flex: '1 1 0%',
    fontSize: '1rem',
    lineHeight: '1.5rem',
    color: vars.color.grey900,
  },
]);

export const favButton = style({
  flexShrink: 0,
  padding: '0.25rem',
  ...transition.transform,
  selectors: {
    '&:active': { transform: 'scale(0.9)' },
  },
});

export const favIcon = style({ width: '1.25rem', height: '1.25rem' });

export const details = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.125rem',
});

export const location = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.125rem',
});

export const locationText = style({
  fontSize: '13px',
  lineHeight: '21px',
  color: vars.color.grey500,
});

export const chevron = style({ color: vars.color.grey400 });

export const price = style({
  fontSize: '1rem',
  lineHeight: '1.5rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const column = style({
  display: 'flex',
  flexDirection: 'column',
});

export const chips = style([
  scrollbarHide,
  {
    display: 'flex',
    gap: '0.375rem',
    overflowX: 'auto',
    paddingInline: '1rem',
    paddingBlock: '0.75rem',
  },
]);

const chipBase = style({
  flexShrink: 0,
  borderRadius: '9999px',
  paddingInline: '1rem',
  paddingBlock: '0.5rem',
  fontSize: '0.875rem',
  fontWeight: 500,
  lineHeight: '1.25rem',
  ...transition.all,
});

export const chip = styleVariants({
  active: [
    chipBase,
    {
      backgroundColor: vars.color.primary500,
      color: '#fff',
      filter: 'drop-shadow(0px 4px 7px rgba(245, 88, 0, 0.2))',
    },
  ],
  inactive: [
    chipBase,
    {
      backgroundColor: vars.color.grey100,
      color: vars.color.grey700,
    },
  ],
});

export const empty = style({
  marginTop: '5rem',
  textAlign: 'center',
  color: vars.color.grey500,
});
