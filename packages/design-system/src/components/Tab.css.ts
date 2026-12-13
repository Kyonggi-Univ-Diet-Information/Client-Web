import { style } from '@vanilla-extract/css';

import { vars } from '../theme.css';

export const tabContainer = style({
  display: 'flex',
  flexDirection: 'column',
});

export const tabListUnderline = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '0.25rem',
  padding: '0.25rem',
});

export const tabListText = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '0.25rem',
  borderBottom: `1px solid ${vars.color.grey200}`,
  paddingTop: '0.25rem',
});

export const tabButtonBase = style({
  flex: 1,
  textAlign: 'center',
  transition: 'color 0.15s',
});

export const tabButtonSm = style({
  height: '2.5rem',
  paddingTop: '0.625rem',
  paddingBottom: '0.625rem',
  fontSize: '1rem',
});

export const tabButtonMd = style({
  height: '3rem',
  paddingTop: '0.75rem',
  paddingBottom: '0.75rem',
  fontSize: '1.125rem',
});

export const tabButtonTextVariant = style({
  marginBottom: '-1px',
  borderBottom: '2px solid transparent',
  paddingTop: '0.25rem',
  paddingBottom: '0.25rem',
});

export const tabButtonSelectedUnderline = style({
  color: vars.color.grey900,
  fontWeight: 600,
});

export const tabButtonSelectedText = style({
  color: vars.color.grey900,
  fontWeight: 600,
  borderBottomColor: vars.color.grey900,
});

export const tabButtonUnselectedText = style({
  color: vars.color.grey400,
  fontWeight: 400,
  borderBottomColor: 'transparent',
});

export const tabButtonUnselectedUnderline = style({
  color: vars.color.grey400,
  fontWeight: 600,
});

export const tabTrackSm = style({
  position: 'relative',
  width: '100%',
  borderRadius: '9999px',
  backgroundColor: vars.color.grey100,
  height: '0.125rem',
});

export const tabTrackMd = style({
  position: 'relative',
  width: '100%',
  borderRadius: '9999px',
  backgroundColor: vars.color.grey100,
  height: '0.25rem',
});

export const tabIndicatorBase = style({
  position: 'absolute',
  top: 0,
  bottom: 0,
  borderRadius: '9999px',
  backgroundColor: vars.color.grey900,
  transition: 'left 0.2s, width 0.2s',
});

export const tabIndicatorSm = style({
  height: '0.125rem',
});

export const tabIndicatorMd = style({
  height: '0.25rem',
});
