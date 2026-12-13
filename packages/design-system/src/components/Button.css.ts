import { globalStyle } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { vars } from '../theme.css';

export const buttonRecipe = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    borderRadius: '0.375rem',
    fontSize: '0.875rem',
    fontWeight: 500,
    flexShrink: 0,
    outline: 'none',
    transition: 'all 0.15s',
    selectors: {
      '&:disabled': {
        pointerEvents: 'none',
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
    },
  },
  variants: {
    variant: {
      default: {
        backgroundColor: vars.color.primary500,
        color: '#fff',
        selectors: {
          '&:hover': {
            backgroundColor: vars.color.primary600,
          },
        },
      },
      destructive: {
        backgroundColor: vars.color.danger,
        color: '#fff',
        selectors: {
          '&:hover': {
            backgroundColor: `color-mix(in srgb, ${vars.color.danger} 90%, transparent)`,
          },
          '&:focus-visible': {
            boxShadow: `0 0 0 3px color-mix(in srgb, ${vars.color.danger} 20%, transparent)`,
          },
        },
      },
      outline: {
        border: `1px solid ${vars.color.grey200}`,
        backgroundColor: '#fff',
        selectors: {
          '&:hover': {
            backgroundColor: vars.color.grey50,
            color: vars.color.grey900,
          },
          '&:active': {
            backgroundColor: vars.color.grey50,
            color: vars.color.grey900,
          },
        },
      },
      primary: {
        backgroundColor: vars.color.primary500,
        color: '#fff',
        selectors: {
          '&:hover': {
            backgroundColor: vars.color.primary600,
          },
        },
      },
      secondary: {
        backgroundColor: vars.color.grey100,
        color: vars.color.grey700,
        selectors: {
          '&:hover': {
            backgroundColor: vars.color.grey200,
          },
          '&:active': {
            backgroundColor: vars.color.grey200,
          },
        },
      },
      ghost: {
        selectors: {
          '&:hover': {
            backgroundColor: vars.color.grey100,
            color: vars.color.grey700,
          },
        },
      },
      link: {
        color: vars.color.primary500,
        textUnderlineOffset: '4px',
        selectors: {
          '&:hover': {
            textDecoration: 'underline',
          },
        },
      },
      kakao: {
        backgroundColor: vars.color.kakao,
        color: vars.color.kakaoLabel,
        selectors: {
          '&:hover': {
            backgroundColor: vars.color.kakaoHover,
          },
        },
      },
    },
    size: {
      default: {
        height: '2.25rem',
        paddingLeft: '1rem',
        paddingRight: '1rem',
        paddingTop: '0.5rem',
        paddingBottom: '0.5rem',
      },
      sm: {
        height: '2rem',
        borderRadius: '0.75rem',
        gap: '0.375rem',
        paddingLeft: '0.75rem',
        paddingRight: '0.75rem',
      },
      lg: {
        height: '2.5rem',
        borderRadius: '0.375rem',
        paddingLeft: '1.5rem',
        paddingRight: '1.5rem',
      },
      icon: {
        width: '2.25rem',
        height: '2.25rem',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

globalStyle(`${buttonRecipe.classNames.base} > svg`, {
  pointerEvents: 'none',
  flexShrink: 0,
});
