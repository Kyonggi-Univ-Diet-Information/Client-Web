import { style } from '@vanilla-extract/css';

import { media, transition, vars } from '@/shared/styles';

// 헤더와 같은 폭(max-width 1180px, gutter)으로 맞춰 데스크톱에서도 헤더 오른쪽 끝에 붙어요
export const wrapper = style({
  pointerEvents: 'none',
  position: 'fixed',
  insetInline: 0,
  top: 0,
  zIndex: 51,
  paddingTop: 'var(--safe-area-top)',
});

export const inner = style({
  display: 'flex',
  height: '4rem',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'flex-end',
  paddingInline: '1rem',
  '@media': {
    [media.md]: { paddingInline: vars.spacing.gutter },
    [media.lg]: { marginInline: 'auto', maxWidth: '1180px' },
  },
});

export const button = style({
  pointerEvents: 'auto',
  padding: '0.25rem',
  ...transition.transform,
  selectors: {
    '&:active': { transform: 'scale(0.9)' },
  },
});

export const icon = style({ color: vars.color.grey400 });
