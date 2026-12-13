import { style } from '@vanilla-extract/css';

import { vars } from '@/shared/styles';

export const container = style({
  display: 'flex',
  minHeight: '100vh',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#fff',
  paddingInline: '1.5rem',
  textAlign: 'center',
});

export const emoji = style({
  marginBottom: '2rem',
  fontSize: '3.75rem',
  lineHeight: 1,
});

export const title = style({
  marginBottom: '1rem',
  fontSize: '1.5rem',
  lineHeight: '2rem',
  fontWeight: 700,
  color: vars.color.grey900,
});

export const description = style({ color: vars.color.grey500 });

export const descriptionSpaced = style([
  description,
  { marginBottom: '0.5rem' },
]);

export const inquiryBox = style({
  marginTop: '2rem',
  borderRadius: '0.5rem',
  backgroundColor: vars.color.grey100,
  paddingInline: '1.5rem',
  paddingBlock: '1rem',
});

export const inquiryLabel = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  color: vars.color.grey500,
});

export const inquiryLink = style({
  marginTop: '0.5rem',
  fontWeight: 500,
  textDecorationLine: 'underline',
  color: vars.color.primary500,
});
