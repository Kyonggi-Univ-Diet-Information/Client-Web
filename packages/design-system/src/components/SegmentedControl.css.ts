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
    flex: 1,
    whiteSpace: 'nowrap',
    paddingLeft: '1rem',
    paddingRight: '1rem',
    fontSize: '1rem',
    transition: 'color 0.15s, background-color 0.15s',
    border: 'none',
    cursor: 'pointer',
  },
  variants: {
    selected: {
      true: {
        borderRadius: '9999px',
        backgroundColor: '#25251f',
        paddingTop: '0.75rem',
        paddingBottom: '0.75rem',
        fontWeight: 600,
        color: '#fff',
        boxShadow: '0px 2px 2px rgba(0, 0, 0, 0.1)',
      },
      false: {
        borderRadius: '0.5rem',
        paddingTop: '0.625rem',
        paddingBottom: '0.625rem',
        fontWeight: 500,
        color: '#999',
      },
    },
  },
  defaultVariants: {
    selected: false,
  },
});
