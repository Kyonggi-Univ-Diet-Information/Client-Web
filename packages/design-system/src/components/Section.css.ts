import { style } from '@vanilla-extract/css';

import { vars } from '../theme.css';

export const sectionContainer = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

export const sectionHeaderEl = style({
  display: 'flex',
  flexDirection: 'column',
});

export const sectionHeaderInner = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const sectionHeaderTitleGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
});

export const sectionHeaderTitle = style({
  fontSize: '1.25rem',
  fontWeight: 600,
  lineHeight: '1.75rem',
  letterSpacing: '-0.48px',
});

export const sectionHeaderSubtitle = style({
  fontSize: '0.875rem',
  color: vars.color.grey600,
});

export const sectionContent = style({
  display: 'flex',
  maxWidth: '100%',
  gap: '1rem',
  overflowX: 'scroll',
  scrollbarWidth: 'none',
});
