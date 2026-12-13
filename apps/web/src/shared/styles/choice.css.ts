import { vars } from '@kiryong/design-system/theme';
import { style, styleVariants } from '@vanilla-extract/css';

import { transition } from './tokens';
import { spin } from './utilities.css';

const choiceOptionBase = style({
  width: '100%',
  borderRadius: '0.75rem',
  borderWidth: '1px',
  borderStyle: 'solid',
  padding: '1rem',
  textAlign: 'left',
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  ...transition.all,
  selectors: {
    '&:active': { transform: 'scale(0.98)' },
  },
});

export const choiceOption = styleVariants({
  selected: [
    choiceOptionBase,
    {
      borderColor: vars.color.primary500,
      backgroundColor: `color-mix(in oklab, ${vars.color.primary500} 5%, transparent)`,
      color: vars.color.primary500,
      fontWeight: 600,
    },
  ],
  default: [
    choiceOptionBase,
    {
      borderColor: vars.color.grey100,
      backgroundColor: vars.color.grey50,
      color: vars.color.grey600,
      selectors: {
        '&:hover': { backgroundColor: vars.color.grey100 },
      },
    },
  ],
});

export const choiceLoading = style({
  display: 'flex',
  height: '10rem',
  alignItems: 'center',
  justifyContent: 'center',
});

export const choiceSpinner = style([
  spin,
  {
    width: '1.5rem',
    height: '1.5rem',
    borderRadius: '9999px',
    border: `2px solid ${vars.color.grey200}`,
    borderTopColor: vars.color.primary500,
  },
]);
