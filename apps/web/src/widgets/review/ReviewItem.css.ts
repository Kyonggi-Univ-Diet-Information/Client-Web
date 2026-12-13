import { style } from '@vanilla-extract/css';

import { gutterX, media, vars } from '@/shared/styles';

export const item = style([
  gutterX,
  {
    display: 'flex',
    width: '100%',
    flexDirection: 'column',
    gap: '0.75rem',
    borderTop: `1px solid ${vars.color.grey100}`,
    paddingBlock: '1.25rem',
  },
]);

export const row = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const profile = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
});

export const avatar = style({
  width: '2.25rem',
  height: '2.25rem',
  backgroundColor: vars.color.grey100,
});

export const avatarFallback = style({ backgroundColor: 'transparent' });

export const avatarImage = style({
  height: '21px',
  width: '24px',
  objectFit: 'contain',
});

export const nickname = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const body = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
});

export const ratingGroup = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
});

export const stars = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.25rem',
});

export const starFilled = style({
  fill: vars.color.primary500,
  color: vars.color.primary500,
});

export const starEmpty = style({
  fill: vars.color.grey200,
  color: vars.color.grey200,
});

export const bestBadge = style({
  borderRadius: '2px',
  border: `0.4px solid ${vars.color.primary500}`,
  backgroundColor: '#fff',
  paddingInline: '0.25rem',
  paddingBlock: '0.125rem',
  fontSize: '0.75rem',
  lineHeight: '1rem',
  fontWeight: 500,
  letterSpacing: vars.tracking.tight8,
  color: vars.color.primary500,
});

export const date = style({
  fontSize: '0.75rem',
  lineHeight: '1rem',
  fontWeight: 500,
  color: vars.color.grey400,
});

export const images = style({
  marginTop: '0.25rem',
  marginRight: '-1rem',
  display: 'flex',
  gap: '0.125rem',
  overflowX: 'auto',
  borderRadius: '0.5rem',
  scrollbarWidth: 'none',
  '@media': {
    [media.md]: { marginRight: `calc(${vars.spacing.gutter} * -1)` },
  },
});

export const imageItem = style({
  width: '154px',
  height: '154px',
  flexShrink: 0,
  borderColor: vars.color.grey100,
});

export const image = style({
  width: '100%',
  height: '100%',
  borderRadius: '0.5rem',
  objectFit: 'cover',
});

export const keywords = style({
  paddingTop: '0.375rem',
  paddingBottom: '0.25rem',
});

export const content = style({
  fontSize: '0.875rem',
  lineHeight: vars.leading['21'],
  fontWeight: 500,
  overflowWrap: 'break-word',
  whiteSpace: 'pre-wrap',
  color: vars.color.grey900,
});

export const footer = style({
  display: 'flex',
  justifyContent: 'flex-end',
});
