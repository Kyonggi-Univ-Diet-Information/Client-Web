import { style } from '@vanilla-extract/css';

export const authPageWrapperStyle = style({
  position: 'relative',
  inset: 0,
  display: 'flex',
  height: '100vh',
  width: '100%',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  backgroundColor: '#f9fafb',
});

export const authTopGradient = style({
  pointerEvents: 'none',
  position: 'absolute',
  top: '-6rem',
  left: '-6rem',
  height: '40vh',
  width: '100vw',
  borderRadius: '9999px',
  backgroundColor: 'rgba(255, 101, 46, 0.1)',
  filter: 'blur(120px)',
});

export const authBottomGradient = style({
  pointerEvents: 'none',
  position: 'absolute',
  bottom: '-6rem',
  right: '-6rem',
  height: '500px',
  width: '100vw',
  borderRadius: '9999px',
  backgroundColor: '#ffedd5',
  filter: 'blur(120px)',
});

export const authCardMotionDiv = style({
  zIndex: 20,
  width: '100%',
  paddingLeft: '1.5rem',
  paddingRight: '1.5rem',
});

export const authCardInner = style({
  borderTopLeftRadius: '2rem',
  borderTopRightRadius: '2rem',
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  padding: '2rem',
  boxShadow: '0 20px 50px -20px rgba(0, 0, 0, 0.1)',
  outline: '1px solid rgba(0, 0, 0, 0.05)',
  backdropFilter: 'blur(24px)',
});

export const authCardInnerRoundedBottom = style({
  borderBottomLeftRadius: '2rem',
  borderBottomRightRadius: '2rem',
});
