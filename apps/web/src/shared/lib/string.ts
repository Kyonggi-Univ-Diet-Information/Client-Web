import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'pt': ['pt-safe', 'pt-safe-4rem', 'pt-safe-5rem', 'pt-safe-6rem'],
      'pb': ['pb-safe-24', 'pb-safe-5rem', 'pb-safe-122'],
      'px': ['px-page-center'],
      'h': ['h-safe-header'],
      'top': ['top-safe-5rem'],
      'bottom': ['bottom-safe-3rem'],
    },
  },
});

export const cn = (...inputs: ClassValue[]) => {
  // eslint-disable-next-line tailwindcss/no-custom-classname
  return twMerge(clsx(inputs));
};
