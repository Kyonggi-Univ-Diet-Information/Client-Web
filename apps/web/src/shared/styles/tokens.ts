export const safeAreaTop = 'var(--safe-area-top)';
export const safeAreaBottom = 'var(--safe-area-bottom)';

export const withSafeTop = (value: string) => `calc(${value} + ${safeAreaTop})`;
export const withSafeBottom = (value: string) =>
  `calc(${value} + ${safeAreaBottom})`;

export const pageCenterPadding = 'max(0px, calc((100% - 1180px) / 2))';

export const media = {
  sm: 'screen and (min-width: 480px)',
  md: 'screen and (min-width: 768px)',
  lg: 'screen and (min-width: 1280px)',
  xl: 'screen and (min-width: 1440px)',
} as const;

export const lineClamp = (lines: number) =>
  ({
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: lines,
  }) as const;

export const shadow = {
  sm: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
} as const;

export const coloredShadowLg = (color: string) =>
  `0 10px 15px -3px ${color}, 0 4px 6px -4px ${color}`;

const easing = 'cubic-bezier(0.4, 0, 0.2, 1)';

export const transition = {
  colors: {
    transitionProperty:
      'color, background-color, border-color, outline-color, text-decoration-color, fill, stroke',
    transitionTimingFunction: easing,
    transitionDuration: '150ms',
  },
  all: {
    transitionProperty: 'all',
    transitionTimingFunction: easing,
    transitionDuration: '150ms',
  },
  transform: {
    transitionProperty: 'transform, translate, scale, rotate',
    transitionTimingFunction: easing,
    transitionDuration: '150ms',
  },
  opacity: {
    transitionProperty: 'opacity',
    transitionTimingFunction: easing,
    transitionDuration: '150ms',
  },
} as const;

export const palette = {
  red50: 'oklch(97.1% 0.013 17.38)',
  red500: 'oklch(63.7% 0.237 25.331)',
  red600: 'oklch(57.7% 0.245 27.325)',
} as const;
