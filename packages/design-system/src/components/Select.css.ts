import { keyframes, style } from '@vanilla-extract/css';

import { vars } from '../theme.css';

const fadeIn = keyframes({
  from: { opacity: 0, transform: 'scale(0.95)' },
  to: { opacity: 1, transform: 'scale(1)' },
});

const fadeOut = keyframes({
  from: { opacity: 1, transform: 'scale(1)' },
  to: { opacity: 0, transform: 'scale(0.95)' },
});

export const selectTrigger = style({
  display: 'flex',
  width: 'fit-content',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem',
  borderRadius: '0.375rem',
  border: `1px solid ${vars.color.grey200}`,
  backgroundColor: 'transparent',
  paddingLeft: '0.75rem',
  paddingRight: '0.75rem',
  paddingTop: '0.5rem',
  paddingBottom: '0.5rem',
  fontSize: '0.875rem',
  whiteSpace: 'nowrap',
  outline: 'none',
  transition: 'color 0.15s',
  cursor: 'pointer',
  selectors: {
    '&[data-size="default"]': {
      height: '2.25rem',
    },
    '&[data-size="sm"]': {
      height: '2rem',
    },
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.5,
    },
    '&:focus-visible': {
      borderColor: vars.color.primary500,
      boxShadow: `0 0 0 3px color-mix(in srgb, ${vars.color.primary500} 50%, transparent)`,
    },
    '&[aria-invalid="true"]': {
      borderColor: vars.color.danger,
      boxShadow: `0 0 0 3px color-mix(in srgb, ${vars.color.danger} 20%, transparent)`,
    },
    '&[data-placeholder]': {
      color: vars.color.grey400,
    },
  },
});

export const selectContent = style({
  position: 'relative',
  zIndex: 50,
  maxHeight: 'var(--radix-select-content-available-height)',
  minWidth: '8rem',
  overflowX: 'hidden',
  overflowY: 'auto',
  borderRadius: '0.375rem',
  border: `1px solid ${vars.color.grey200}`,
  backgroundColor: '#fff',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
  selectors: {
    '&[data-state="open"]': {
      animationName: fadeIn,
      animationDuration: '150ms',
    },
    '&[data-state="closed"]': {
      animationName: fadeOut,
      animationDuration: '150ms',
    },
    '&[data-side="bottom"]': {
      transform: 'translateY(4px)',
    },
    '&[data-side="top"]': {
      transform: 'translateY(-4px)',
    },
  },
});

export const selectViewport = style({
  padding: '0.25rem',
});

export const selectViewportPopper = style({
  height: 'var(--radix-select-trigger-height)',
  width: '100%',
  minWidth: 'var(--radix-select-trigger-width)',
  scrollMarginTop: '0.25rem',
  scrollMarginBottom: '0.25rem',
});

export const selectLabel = style({
  paddingLeft: '0.5rem',
  paddingRight: '0.5rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  fontSize: '0.75rem',
  color: vars.color.grey400,
});

export const selectItem = style({
  position: 'relative',
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: '0.125rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  paddingRight: '2rem',
  paddingLeft: '0.5rem',
  fontSize: '0.875rem',
  outline: 'none',
  userSelect: 'none',
  cursor: 'default',
  selectors: {
    '&:focus': {
      backgroundColor: vars.color.grey100,
      color: vars.color.grey900,
    },
    '&[data-disabled]': {
      pointerEvents: 'none',
      opacity: 0.5,
    },
  },
});

export const selectItemIndicator = style({
  position: 'absolute',
  right: '0.5rem',
  display: 'flex',
  width: '0.875rem',
  height: '0.875rem',
  alignItems: 'center',
  justifyContent: 'center',
});

export const selectSeparator = style({
  pointerEvents: 'none',
  marginLeft: '-0.25rem',
  marginRight: '-0.25rem',
  marginTop: '0.25rem',
  marginBottom: '0.25rem',
  height: '1px',
  backgroundColor: vars.color.grey200,
});

export const selectScrollButton = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  paddingTop: '0.25rem',
  paddingBottom: '0.25rem',
  cursor: 'default',
});
