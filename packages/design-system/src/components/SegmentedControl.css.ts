import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

export const segmentedControlContainer = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.125rem',
  borderRadius: '9999px',
  backgroundColor: '#fff',
  padding: '0.375rem',
});

export const segmentedControlButton = recipe({
  base: {
    position: 'relative',
    flex: 1,
    whiteSpace: 'nowrap',
    paddingLeft: '1rem',
    paddingRight: '1rem',
    paddingTop: '0.75rem',
    paddingBottom: '0.75rem',
    borderRadius: '9999px',
    fontSize: '1rem',
    transition: 'color 0.2s',
    border: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer',
  },
  variants: {
    selected: {
      true: {
        fontWeight: 600,
        color: '#fff',
      },
      false: {
        fontWeight: 500,
        color: '#999',
      },
    },
  },
  defaultVariants: {
    selected: false,
  },
});

export const segmentedControlIndicator = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: '#25251f',
  boxShadow: '0px 2px 2px rgba(0, 0, 0, 0.1)',
});

export const segmentedControlLabel = style({
  position: 'relative',
});
