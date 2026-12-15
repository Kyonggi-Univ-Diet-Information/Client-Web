import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { componentsLayer } from '../layers.css';
import { vars } from '../theme.css';

export const chipNavigationContainer = style({
  '@layer': {
    [componentsLayer]: {
      display: 'flex',
      width: '100%',
      flexShrink: 0,
      alignItems: 'center',
      gap: '0.375rem',
      overflowX: 'scroll',
      borderBottom: `1px solid ${vars.color.grey100}`,
      backgroundColor: '#fff',
      paddingBottom: '0.75rem',
      scrollbarWidth: 'none',
    },
  },
});

export const chipNavigationSpacer = style({
  width: '1rem',
  height: '1rem',
  flexShrink: 0,
  '@media': {
    'screen and (min-width: 768px)': {
      width: `calc(${vars.spacing.gutter} - 0.375rem)`,
    },
  },
});

export const chipItem = recipe({
  base: {
    flexShrink: 0,
    borderRadius: '9999px',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    transition: 'color 0.15s, background-color 0.15s',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
  },
  variants: {
    variant: {
      point: {},
      black: {},
    },
    size: {
      md: {
        paddingLeft: '1rem',
        paddingRight: '1rem',
        paddingTop: '0.5rem',
        paddingBottom: '0.5rem',
        fontSize: '0.875rem',
      },
      small: {
        paddingLeft: '0.75rem',
        paddingRight: '0.75rem',
        paddingTop: '0.375rem',
        paddingBottom: '0.375rem',
        fontSize: '0.8125rem',
      },
    },
    selected: {
      true: {},
      false: {},
    },
  },
  compoundVariants: [
    {
      variants: { variant: 'point', selected: true },
      style: {
        backgroundColor: vars.color.primary500,
        color: '#fff',
        boxShadow: '0px 4px 6px rgba(245, 88, 0, 0.2)',
      },
    },
    {
      variants: { variant: 'point', selected: false },
      style: {
        backgroundColor: vars.color.grey100,
        color: vars.color.grey600,
      },
    },
    {
      variants: { variant: 'black', selected: true },
      style: {
        border: `1px solid ${vars.color.grey900}`,
        backgroundColor: vars.color.grey900,
        color: '#fff',
      },
    },
    {
      variants: { variant: 'black', selected: false },
      style: {
        border: `1px solid ${vars.color.grey200}`,
        backgroundColor: '#fff',
        color: vars.color.grey600,
      },
    },
  ],
  defaultVariants: {
    variant: 'point',
    size: 'md',
    selected: false,
  },
});
