import { style } from '@vanilla-extract/css';

import { transition, vars } from '@/shared/styles';

export const container = style({
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  gap: '1rem',
});

export const loginButton = style({
  height: '52px',
  width: '100%',
  gap: '0.625rem',
  borderRadius: '0.5rem',
  paddingInline: '1.25rem',
  fontSize: '1rem',
  lineHeight: '1.5rem',
  fontWeight: 600,
  color: vars.color.grey900,
  ...transition.all,
  selectors: {
    '&:active': { transform: 'scale(0.98)' },
  },
});

export const kakao = style({
  backgroundColor: vars.color.kakao,
  selectors: {
    '&:hover': { backgroundColor: vars.color.kakaoHover },
  },
});

export const apple = style({
  backgroundColor: '#000',
  color: '#fff',
  selectors: {
    '&:hover': { backgroundColor: 'rgb(0 0 0 / 0.9)' },
  },
});

export const appleIcon = style({
  marginTop: '3px',
  transform: 'scale(1.5)',
});

export const google = style({
  border: `1px solid ${vars.color.grey200}`,
  backgroundColor: '#fff',
  selectors: {
    '&:hover': { backgroundColor: vars.color.grey50 },
  },
});
