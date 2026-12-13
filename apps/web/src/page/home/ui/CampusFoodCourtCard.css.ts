import { style } from '@vanilla-extract/css';

import { componentsLayer, vars } from '@/shared/styles';

export const card = style({
  '@layer': {
    [componentsLayer]: {
      display: 'flex',
      flexDirection: 'column',
      gap: '5px',
      borderRadius: '16px',
      backgroundColor: '#fff',
      paddingInline: '1.25rem',
      paddingBlock: '0.625rem',
    },
  },
});

export const header = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingBlock: '0.25rem',
});

export const location = style({
  fontSize: '1.125rem',
  lineHeight: '1.75rem',
  fontWeight: 600,
  color: vars.color.grey900,
});

export const menuLink = style({
  borderRadius: '9999px',
  backgroundColor: '#f3f4f6',
  paddingInline: '0.625rem',
  paddingBlock: '0.375rem',
  fontSize: '13px',
  fontWeight: 500,
  color: '#555',
});

export const infoGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  borderTop: '1px solid #efefef',
  paddingTop: '1rem',
  paddingBottom: '1.25rem',
});

export const infoItem = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  selectors: {
    '&:not(:last-child)': {
      borderRight: '1px solid #efefef',
    },
  },
});

export const infoItemIndented = style([infoItem, { paddingLeft: '1rem' }]);

export const infoLabel = style({
  fontSize: '0.875rem',
  lineHeight: '1.25rem',
  color: '#767676',
});

export const infoValue = style({
  fontSize: '20px',
  fontWeight: 600,
  color: vars.color.grey900,
});
