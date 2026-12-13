import { style, styleVariants } from '@vanilla-extract/css';

import { vars } from '@/shared/styles';

export const card = style({
  width: '100%',
  overflow: 'hidden',
  borderRadius: '1rem',
  backgroundColor: '#fff',
});

export const header = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingInline: '1.25rem',
  paddingTop: '1rem',
  paddingBottom: '0.875rem',
});

export const mealLabel = style({
  fontSize: '1rem',
  lineHeight: '1.5rem',
  fontWeight: 500,
  color: vars.color.grey900,
});

export const menuList = style({
  display: 'flex',
  flexDirection: 'column',
  paddingInline: '1.25rem',
  paddingBottom: '0.5rem',
});

export const menuItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  paddingBlock: '0.625rem',
  selectors: {
    '&:not(:last-child)': {
      borderBottom: `1px solid ${vars.color.grey50}`,
    },
  },
});

export const bullet = style({
  width: '0.375rem',
  height: '0.375rem',
  flexShrink: 0,
  borderRadius: '9999px',
  backgroundColor: vars.color.grey200,
});

export const menuName = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 500,
  color: vars.color.grey900,
});

export const noticeWrapper = style({
  paddingInline: '1rem',
  paddingTop: '0.75rem',
  paddingBottom: '1rem',
});

export const notice = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: '1rem',
  backgroundColor: vars.color.grey50,
  paddingInline: '1rem',
  paddingBlock: '0.75rem',
});

export const noticeIcon = style({
  flexShrink: 0,
  color: vars.color.grey400,
});

export const noticeText = style({
  fontSize: '0.75rem',
  lineHeight: '1rem',
  color: vars.color.grey400,
});

const badgeBase = style({
  borderRadius: '0.5rem',
  paddingInline: '0.75rem',
  paddingBlock: '0.375rem',
  fontSize: '0.75rem',
  lineHeight: vars.leading['18'],
  fontWeight: 500,
  letterSpacing: vars.tracking.tight1,
});

export const servingBadge = styleVariants({
  upcoming: [
    badgeBase,
    { backgroundColor: 'rgba(13, 116, 218, 0.06)', color: '#0d74da' },
  ],
  serving: [
    badgeBase,
    { backgroundColor: 'rgba(33, 170, 75, 0.06)', color: '#21aa4b' },
  ],
  ended: [
    badgeBase,
    { backgroundColor: vars.color.grey100, color: vars.color.grey500 },
  ],
});
