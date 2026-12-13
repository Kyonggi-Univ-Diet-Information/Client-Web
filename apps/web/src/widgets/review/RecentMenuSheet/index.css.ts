import { style } from '@vanilla-extract/css';

import { truncate, vars } from '@/shared/styles';

export const header = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  paddingTop: '1rem',
  paddingRight: '1rem',
  paddingLeft: '1.25rem',
});

export const titleGroup = style({
  display: 'flex',
  flexDirection: 'column',
});

export const title = style({
  fontSize: '1.25rem',
  lineHeight: '1.75rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const subtitle = style({
  paddingTop: '0.25rem',
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  color: vars.color.grey500,
});

export const closeButton = style({
  display: 'flex',
  width: '2rem',
  height: '2rem',
  alignItems: 'center',
  justifyContent: 'center',
  color: vars.color.grey400,
});

export const list = style({
  display: 'flex',
  flexDirection: 'column',
  paddingTop: '0.875rem',
});

export const item = style({
  display: 'flex',
  height: '76px',
  alignItems: 'center',
  gap: '0.75rem',
  borderTop: `1px solid ${vars.color.grey100}`,
  paddingInline: '1.25rem',
  selectors: {
    '&:active': { backgroundColor: vars.color.grey50 },
  },
});

export const thumbnail = style({
  width: '3rem',
  height: '3rem',
  flexShrink: 0,
  borderRadius: '0.5rem',
});

export const itemText = style({
  display: 'flex',
  minWidth: 0,
  flex: '1 1 0%',
  flexDirection: 'column',
  gap: '0.125rem',
});

export const itemLocation = style({
  display: 'flex',
  alignItems: 'center',
  fontSize: vars.text.bodySm,
  color: vars.color.grey500,
});

export const itemName = style([
  truncate,
  {
    fontSize: '1rem',
    lineHeight: '1.5rem',
    fontWeight: 500,
    color: vars.color.grey900,
  },
]);

export const chevron = style({
  flexShrink: 0,
  color: vars.color.grey400,
});

export const footer = style({
  marginTop: '1rem',
  borderTop: `1px solid ${vars.color.grey100}`,
  paddingTop: '1rem',
  textAlign: 'center',
  fontSize: vars.text.bodySm,
  color: vars.color.grey500,
});

export const footerLink = style({
  fontWeight: 500,
  textDecorationLine: 'underline',
  color: vars.color.primary500,
});
