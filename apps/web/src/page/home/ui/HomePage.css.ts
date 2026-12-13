import { style } from '@vanilla-extract/css';

import { media, vars, withSafeBottom, withSafeTop } from '@/shared/styles';

export const pageContainer = style({
  backgroundColor: vars.color.grey100,
  gap: 0,
  padding: 0,
  '@media': {
    [media.lg]: { paddingInline: 0 },
  },
});

export const layout = style({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  '@media': {
    [media.lg]: {
      marginInline: 'auto',
      display: 'grid',
      width: '100%',
      maxWidth: '1180px',
      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
      alignContent: 'start',
      columnGap: '1rem',
      rowGap: '1.5rem',
      paddingInline: vars.spacing.gutter,
      paddingTop: withSafeTop('6rem'),
      paddingBottom: '4rem',
    },
  },
});

export const campusSection = style({
  paddingTop: withSafeTop('5rem'),
  paddingInline: '1rem',
  '@media': {
    [media.md]: { paddingInline: vars.spacing.gutter },
    [media.lg]: { gridColumn: 'span 3 / span 3', padding: 0 },
  },
});

export const mobileOnly = style({
  '@media': {
    [media.lg]: { display: 'none' },
  },
});

export const desktopOnly = style({
  display: 'none',
  '@media': {
    [media.lg]: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
    },
  },
});

export const sectionTitle = style({
  fontSize: '1.125rem',
  lineHeight: vars.leading['26'],
  fontWeight: 600,
  letterSpacing: vars.tracking.tight5,
  color: vars.color.grey900,
});

export const campusTitle = style([sectionTitle, { paddingInline: '0.25rem' }]);

export const reviewSection = style({
  paddingInline: '1rem',
  paddingBlock: '0.5rem',
  '@media': {
    [media.md]: { paddingInline: vars.spacing.gutter },
    [media.lg]: {
      position: 'sticky',
      top: withSafeTop('5rem'),
      gridColumnStart: 3,
      gridRowStart: 2,
      padding: 0,
    },
  },
});

export const dormArea = style({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  backgroundColor: vars.color.grey100,
  paddingInline: '1rem',
  paddingBottom: withSafeBottom('5rem'),
  '@media': {
    [media.lg]: {
      gridColumn: 'span 2 / span 2',
      gridColumnStart: 1,
      gridRowStart: 2,
      overflow: 'hidden',
      borderRadius: '1rem',
      backgroundColor: '#fff',
      padding: 0,
      paddingBottom: '1.5rem',
    },
  },
});

export const dormCard = style({
  overflow: 'hidden',
  borderRadius: '1rem',
  backgroundColor: '#fff',
  '@media': {
    [media.lg]: { borderRadius: 0 },
  },
});

export const dormHeader = style({
  paddingInline: '1.25rem',
  paddingTop: '18px',
  paddingBottom: '0.875rem',
});

export const dormSection = style({
  '@media': {
    [media.lg]: { paddingInline: '1.5rem' },
  },
});

export const calloutContent = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
});

export const calloutIconBox = style({
  display: 'flex',
  width: '2.5rem',
  height: '2.5rem',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '0.5rem',
  backgroundColor: vars.color.grey50,
});

export const chatIcon = style({
  width: '26px',
  height: '26px',
  color: vars.color.primary500,
});

export const calloutText = style({
  display: 'flex',
  flexDirection: 'column',
});

export const calloutTitle = style({
  fontSize: '1rem',
  lineHeight: '1.5rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const calloutDescription = style({
  fontSize: vars.text.bodySm,
  color: vars.color.grey600,
});
