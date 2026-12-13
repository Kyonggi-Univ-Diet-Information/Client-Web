import { style } from '@vanilla-extract/css';

import { fontGyeonggiTitleBold, vars, withSafeBottom } from '@/shared/styles';

export const main = style({
  marginInline: 'auto',
  display: 'flex',
  minHeight: '100dvh',
  width: '100%',
  maxWidth: '430px',
  flexDirection: 'column',
  backgroundColor: '#fff',
  paddingTop: 'var(--safe-area-top)',
  paddingBottom: withSafeBottom('122px'),
});

export const header = style({
  display: 'flex',
  height: '3.5rem',
  alignItems: 'center',
  paddingRight: '1rem',
  paddingLeft: '0.75rem',
});

export const backButton = style({
  display: 'flex',
  cursor: 'pointer',
  alignItems: 'center',
  padding: '0.25rem',
});

export const logoSection = style({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '1rem',
  paddingBottom: '2.25rem',
});

export const logoImage = style({
  width: '82px',
  height: '82px',
  borderRadius: '22px',
  objectFit: 'cover',
});

export const title = style([
  fontGyeonggiTitleBold,
  {
    fontSize: vars.text.titleLg,
    lineHeight: vars.leading.looseTitle,
    letterSpacing: vars.tracking.tight7,
    color: vars.color.primary500,
  },
]);

export const loginSection = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  paddingInline: '1.25rem',
});

export const dividerRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '11px',
});

export const dividerLabel = style({
  fontSize: '0.875rem',
  lineHeight: '2rem',
  fontWeight: 500,
  letterSpacing: vars.tracking.tight5,
  whiteSpace: 'nowrap',
  color: vars.color.grey500,
});

export const buttonArea = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1.5rem',
});

export const policyText = style({
  width: '100%',
  textAlign: 'center',
  fontSize: vars.text.bodySm,
  lineHeight: '2rem',
  fontWeight: 500,
  letterSpacing: vars.tracking.tight5,
  whiteSpace: 'pre-wrap',
  color: vars.color.grey500,
});

export const policyLink = style({
  fontWeight: 600,
  textDecorationLine: 'underline',
});
