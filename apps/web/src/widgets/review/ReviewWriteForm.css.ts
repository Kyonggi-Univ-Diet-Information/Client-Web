import { style, styleVariants } from '@vanilla-extract/css';

import { spin, vars, withSafeBottom } from '@/shared/styles';

export const menuSummary = style({
  display: 'flex',
  gap: '0.625rem',
});

export const menuInfo = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
});

export const menuText = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
  paddingInline: '0.25rem',
});

export const menuMeta = style({
  display: 'flex',
  alignItems: 'center',
  gap: '9px',
  fontSize: '0.875rem',
  lineHeight: vars.leading['21'],
  letterSpacing: vars.tracking.tight3,
  color: vars.color.grey800,
});

export const menuName = style({
  fontSize: '1rem',
  lineHeight: '1.5rem',
  fontWeight: 600,
  letterSpacing: vars.tracking.tight4,
  color: vars.color.grey900,
});

export const step = style({
  display: 'flex',
  minHeight: 0,
  flex: '1 1 0%',
  flexDirection: 'column',
});

export const scrollArea = style({
  minHeight: 0,
  flex: '1 1 0%',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
});

export const intro = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '38px',
  backgroundColor: '#fff',
  paddingInline: '1.25rem',
  paddingTop: '30px',
  paddingBottom: '2rem',
});

export const introTitle = style({
  display: 'flex',
  gap: '0.125rem',
  fontSize: vars.text.titleLg,
  lineHeight: '2rem',
  fontWeight: 600,
  letterSpacing: vars.tracking.tight6,
  color: vars.color.grey800,
});

export const requiredMark = style({
  fontSize: '1.5rem',
  lineHeight: 1.5,
  fontWeight: 700,
  color: vars.color.primary500,
});

export const keywordSection = style({
  borderTop: `2px solid ${vars.color.grey100}`,
  backgroundColor: '#fff',
  paddingInline: '1.25rem',
  paddingTop: '46px',
  paddingBottom: '10rem',
});

export const bottomBar = style({
  flexShrink: 0,
  borderTop: `1px solid ${vars.color.grey100}`,
  backgroundColor: '#fff',
  paddingInline: '1.25rem',
  paddingTop: '0.75rem',
  paddingBottom: withSafeBottom('24px'),
});

export const primaryButton = style({
  display: 'flex',
  height: '46px',
  width: '100%',
  cursor: 'pointer',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '0.5rem',
  backgroundColor: vars.color.kakaoLabel,
  fontSize: '1rem',
  lineHeight: '1.5rem',
  fontWeight: 600,
  color: '#fff',
  selectors: {
    '&:disabled': { cursor: 'default', opacity: 0.4 },
  },
});

export const summarySection = style({
  borderBottom: `1px solid ${vars.color.grey100}`,
  backgroundColor: '#fff',
  paddingInline: '1.25rem',
  paddingBlock: '26px',
});

export const detailSection = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  backgroundColor: '#fff',
  paddingInline: '1.25rem',
  paddingBlock: '1rem',
});

export const ratingGroup = style({
  display: 'flex',
  alignItems: 'center',
});

export const ratingButton = style({
  marginRight: '-0.125rem',
  cursor: 'pointer',
  selectors: {
    '&:last-child': { marginRight: 0 },
  },
});

export const keywordGroups = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2.75rem',
});

export const keywordGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

export const keywordQuestion = style({
  paddingLeft: '0.25rem',
  fontSize: '1.25rem',
  lineHeight: '1.75rem',
  fontWeight: 600,
  letterSpacing: vars.tracking.tight6,
  color: vars.color.grey800,
});

export const keywordOptions = style({
  display: 'flex',
  gap: '7px',
});

const keywordOptionBase = style({
  display: 'flex',
  flex: '1 1 0%',
  cursor: 'pointer',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  borderWidth: '1.8px',
  borderStyle: 'solid',
  paddingBlock: '0.5rem',
  fontSize: '1rem',
  lineHeight: '1.25rem',
  fontWeight: 500,
});

export const keywordOption = styleVariants({
  selected: [
    keywordOptionBase,
    { borderColor: vars.color.primary500, color: vars.color.primary500 },
  ],
  default: [
    keywordOptionBase,
    { borderColor: vars.color.grey100, color: vars.color.grey400 },
  ],
});

export const contentField = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

export const contentHeader = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.375rem',
});

export const contentTitle = style({
  fontSize: '1.125rem',
  lineHeight: '1.5rem',
  fontWeight: 600,
  letterSpacing: vars.tracking.tight4,
  color: vars.color.grey900,
});

export const optionalLabel = style({
  fontSize: '0.75rem',
  lineHeight: vars.leading['18'],
  color: vars.color.grey400,
});

export const textareaBox = style({
  position: 'relative',
  height: '152px',
  borderRadius: '0.5rem',
  border: `1px solid ${vars.color.grey200}`,
  backgroundColor: '#fff',
});

export const textarea = style({
  width: '100%',
  height: '100%',
  resize: 'none',
  borderRadius: '0.5rem',
  paddingInline: '0.875rem',
  paddingTop: '0.75rem',
  paddingBottom: '2.5rem',
  fontSize: '0.875rem',
  lineHeight: '1.5rem',
  letterSpacing: vars.tracking.tight3,
  color: vars.color.grey900,
  outline: 'none',
  selectors: {
    '&::placeholder': { color: vars.color.grey400 },
  },
});

export const counter = style({
  position: 'absolute',
  right: '0.75rem',
  bottom: '0.75rem',
  fontSize: '0.75rem',
  lineHeight: vars.leading['18'],
});

export const counterCurrent = style({ color: vars.color.grey500 });
export const counterMax = style({ color: vars.color.grey300 });

export const attachButton = style({
  display: 'flex',
  height: '46px',
  cursor: 'pointer',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.375rem',
  borderRadius: '0.5rem',
  border: `1px solid ${vars.color.grey500}`,
  backgroundColor: '#fff',
  fontSize: '0.875rem',
  lineHeight: vars.leading['21'],
  fontWeight: 500,
  color: vars.color.grey900,
  selectors: {
    '&:disabled': { cursor: 'default', opacity: 0.5 },
  },
});

export const attachCount = style({ letterSpacing: vars.tracking.tight3 });

export const photos = style({
  display: 'flex',
  gap: '0.5rem',
});

export const photo = style({
  position: 'relative',
  width: '84px',
  height: '84px',
});

export const photoImage = style({
  width: '100%',
  height: '100%',
  borderRadius: '0.25rem',
  objectFit: 'cover',
});

export const removePhoto = style({
  position: 'absolute',
  top: '0.25rem',
  right: '0.25rem',
  display: 'flex',
  width: '22px',
  height: '22px',
  cursor: 'pointer',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '9999px',
  backgroundColor: vars.color.grey900,
  color: '#fff',
});

export const photoTip = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: '0.5rem',
  backgroundColor: vars.color.grey50,
  padding: '0.75rem',
  fontSize: vars.text.bodySm,
  lineHeight: vars.leading['19'],
  letterSpacing: vars.tracking.tight2,
  color: vars.color.grey500,
});

export const submitSpinner = style([
  spin,
  {
    width: '1rem',
    height: '1rem',
    borderRadius: '9999px',
    border: '2px solid rgb(255 255 255 / 0.3)',
    borderTopColor: '#fff',
  },
]);
