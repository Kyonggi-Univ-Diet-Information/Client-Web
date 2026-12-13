import { style } from '@vanilla-extract/css';

import { vars, withSafeTop } from '@/shared/styles';

export const header = style({
  zIndex: 10,
  display: 'flex',
  height: withSafeTop('3.5rem'),
  flexShrink: 0,
  alignItems: 'center',
  borderBottom: `1px solid ${vars.color.grey100}`,
  backgroundColor: '#fff',
  paddingTop: 'var(--safe-area-top)',
  paddingRight: '1rem',
  paddingLeft: '0.75rem',
});

export const backButton = style({
  display: 'flex',
  cursor: 'pointer',
  alignItems: 'center',
  padding: '0.25rem',
});

export const title = style({
  position: 'absolute',
  left: '50%',
  transform: 'translateX(-50%)',
  fontSize: '1.125rem',
  lineHeight: vars.leading['26'],
  fontWeight: 600,
  letterSpacing: vars.tracking.tight5,
  color: vars.color.grey900,
});
