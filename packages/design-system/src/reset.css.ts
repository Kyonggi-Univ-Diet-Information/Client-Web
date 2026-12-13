import { globalStyle } from '@vanilla-extract/css';

import { resetLayer } from './layers.css';
import { vars } from './theme.css';

globalStyle('*, ::before, ::after, ::backdrop', {
  '@layer': {
    [resetLayer]: {
      boxSizing: 'border-box',
      margin: 0,
      padding: 0,
      border: '0 solid',
    },
  },
});

globalStyle('html, :host', {
  '@layer': {
    [resetLayer]: {
      lineHeight: 1.5,
      WebkitTextSizeAdjust: '100%',
      tabSize: 4,
      WebkitTapHighlightColor: 'transparent',
    },
  },
});

globalStyle('body', {
  '@layer': {
    [resetLayer]: {
      lineHeight: 'inherit',
      backgroundColor: '#fff',
      color: vars.color.grey900,
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
    },
  },
});

globalStyle('hr', {
  '@layer': {
    [resetLayer]: {
      height: 0,
      color: 'inherit',
      borderTopWidth: '1px',
    },
  },
});

globalStyle('h1, h2, h3, h4, h5, h6', {
  '@layer': {
    [resetLayer]: {
      fontSize: 'inherit',
      fontWeight: 'inherit',
    },
  },
});

globalStyle('a', {
  '@layer': {
    [resetLayer]: {
      color: 'inherit',
      textDecoration: 'inherit',
    },
  },
});

globalStyle('b, strong', {
  '@layer': {
    [resetLayer]: {
      fontWeight: 'bolder',
    },
  },
});

globalStyle('ol, ul, menu', {
  '@layer': {
    [resetLayer]: {
      listStyle: 'none',
    },
  },
});

globalStyle('img, svg, video, canvas, audio, iframe, embed, object', {
  '@layer': {
    [resetLayer]: {
      display: 'block',
      verticalAlign: 'middle',
    },
  },
});

globalStyle('img, video', {
  '@layer': {
    [resetLayer]: {
      maxWidth: '100%',
      height: 'auto',
    },
  },
});

globalStyle(
  'button, input, select, optgroup, textarea, ::file-selector-button',
  {
    '@layer': {
      [resetLayer]: {
        font: 'inherit',
        fontFeatureSettings: 'inherit',
        fontVariationSettings: 'inherit',
        letterSpacing: 'inherit',
        color: 'inherit',
        borderRadius: 0,
        backgroundColor: 'transparent',
        opacity: 1,
      },
    },
  },
);

globalStyle('::placeholder', {
  '@layer': {
    [resetLayer]: {
      opacity: 1,
      color: 'color-mix(in oklab, currentcolor 50%, transparent)',
    },
  },
});

globalStyle('textarea', {
  '@layer': {
    [resetLayer]: {
      resize: 'vertical',
    },
  },
});

globalStyle(
  'button, input:where([type="button"], [type="reset"], [type="submit"]), ::file-selector-button',
  {
    '@layer': {
      [resetLayer]: {
        appearance: 'button',
      },
    },
  },
);

globalStyle('[hidden]:where(:not([hidden="until-found"]))', {
  '@layer': {
    [resetLayer]: {
      display: 'none !important' as 'none',
    },
  },
});
