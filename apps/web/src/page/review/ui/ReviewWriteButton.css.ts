import { style } from '@vanilla-extract/css';

import { shadow, transition, vars, withSafeBottom } from '@/shared/styles';

export const wrapper = style({
  pointerEvents: 'none',
  position: 'fixed',
  bottom: withSafeBottom('3rem'),
  left: '50%',
  zIndex: 40,
  display: 'flex',
  width: '100%',
  maxWidth: '28rem',
  transform: 'translateX(-50%)',
  justifyContent: 'center',
  paddingInline: '1.5rem',
});

export const link = style({ pointerEvents: 'auto' });

export const button = style({
  display: 'flex',
  height: '2.75rem',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: '9999px',
  backgroundColor: vars.color.grey900,
  paddingInline: '1rem !important',
  color: '#fff',
  boxShadow: shadow.lg,
  ...transition.all,
  selectors: {
    '&:hover': { backgroundColor: vars.color.grey900 },
    '&:active': { transform: 'scale(0.95)' },
  },
});

export const label = style({
  fontSize: vars.text.bodySm,
  fontWeight: 600,
});
