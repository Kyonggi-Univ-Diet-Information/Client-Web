import { vars } from '@kiryong/design-system/theme';
import { style, styleVariants } from '@vanilla-extract/css';

export const sortSheetTitle = style({
  paddingInline: '1.25rem',
  paddingBlock: '1rem',
  fontSize: '1.25rem',
  lineHeight: '1.75rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const sortSheetList = style({
  display: 'flex',
  flexDirection: 'column',
});

const optionBase = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingInline: '1.25rem',
  paddingBlock: '1rem',
  fontSize: '1.125rem',
  lineHeight: '1.75rem',
});

export const sortSheetOption = styleVariants({
  selected: [optionBase, { color: vars.color.primary500, fontWeight: 500 }],
  default: [optionBase, { color: vars.color.grey900 }],
});

export const sortSheetCheck = style({ color: vars.color.primary500 });
