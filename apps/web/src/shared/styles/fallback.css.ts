import { vars } from '@kiryong/design-system/theme';
import { style } from '@vanilla-extract/css';

export const fallbackContainer = style({
  display: 'flex',
  minHeight: '60vh',
  width: '100%',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '1rem',
});

export const fallbackDescription = style({ color: vars.color.grey600 });

export const fallbackActions = style({ display: 'flex', gap: '0.5rem' });
