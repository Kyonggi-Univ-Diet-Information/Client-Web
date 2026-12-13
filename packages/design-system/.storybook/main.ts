import { resolve } from 'path';
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (config) => {
    const { vanillaExtractPlugin } = await import('@vanilla-extract/vite-plugin');
    config.plugins = [...(config.plugins ?? []), vanillaExtractPlugin()];
    config.resolve = {
      ...config.resolve,
      alias: {
        ...config.resolve?.alias,
        'next/link': resolve(__dirname, './mocks/NextLink.tsx'),
        'next/navigation': resolve(__dirname, './mocks/next-navigation.ts'),
      },
    };
    return config;
  },
};

export default config;
