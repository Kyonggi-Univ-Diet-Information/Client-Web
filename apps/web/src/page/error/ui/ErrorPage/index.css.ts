import { style } from '@vanilla-extract/css';

import { fontTossFace, vars } from '@/shared/styles';

export const container = style({
  display: 'flex',
  minHeight: '100dvh',
  width: '100%',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  paddingInline: '1.5rem',
  textAlign: 'center',
  backgroundColor: '#fff',
});

export const emoji = style([
  fontTossFace,
  { marginBottom: '1.5rem', fontSize: '3.75rem', lineHeight: 1 },
]);

export const title = style({
  marginBottom: '0.5rem',
  fontSize: '1.5rem',
  lineHeight: '2rem',
  fontWeight: 700,
  letterSpacing: '-0.48px',
  color: vars.color.grey900,
});

export const description = style({
  fontSize: '0.9375rem',
  lineHeight: '1.5rem',
  color: vars.color.grey500,
});

export const actions = style({
  display: 'flex',
  width: '100%',
  maxWidth: '20rem',
  gap: '0.5rem',
  marginTop: '2rem',
});

export const button = style({ flex: 1, borderRadius: '0.75rem' });

export const digest = style({
  marginTop: '1.5rem',
  fontSize: '0.75rem',
  lineHeight: '1rem',
  color: vars.color.grey400,
});
