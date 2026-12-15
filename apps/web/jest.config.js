// eslint-disable-next-line @typescript-eslint/no-require-imports
const nextJest = require('next/jest');

const createJestConfig = nextJest({
  // next.js 앱의 경로를 제공하여 next.config.js 및 .env 파일을 로드
  dir: './',
});

/** @type {import('jest').Config} */
const customJestConfig = {
  // 테스트 환경 설정
  testEnvironment: 'jest-environment-jsdom',

  // Setup 파일들
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],

  // 모듈 경로 매핑 (tsconfig.json의 paths와 동일하게)
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },

  // 테스트 파일 패턴
  testMatch: ['**/?(*.)+(test).[jt]s?(x)'],

  // 커버리지 수집 대상
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.stories.{js,jsx,ts,tsx}',
    '!src/**/__tests__/**',
  ],

  // 커버리지 임계값 (선택사항)
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
};

// next/jest가 비동기 Next.js 설정을 로드할 수 있도록 내보내기
const jestConfig = createJestConfig(customJestConfig);

const NEXT_CSS_MOCK_PATTERN = '^.+\\.(css|sass|scss)$';

// node_modules 중 ESM 전용이라 jest가 변환해야 하는 패키지
// css-what@8은 ESM 전용인데 @vanilla-extract/css(CJS)가 require해요
const ESM_PACKAGES = ['@kiryong/design-system', 'geist', 'css-what'];
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const esmPattern = ESM_PACKAGES.map(escapeRegExp).join('|');
const esmPnpmPattern = ESM_PACKAGES.map((name) =>
  escapeRegExp(name.replace('/', '+')),
).join('|');

module.exports = async () => {
  const config = await jestConfig();
  const { [NEXT_CSS_MOCK_PATTERN]: styleMock, ...moduleNameMapper } =
    config.moduleNameMapper;

  return {
    ...config,
    moduleNameMapper: {
      '/_styles/globals\\.css$': styleMock,
      ...moduleNameMapper,
    },
    transformIgnorePatterns: [
      `/node_modules/(?!\\.pnpm)(?!(${esmPattern})/)`,
      `/node_modules/\\.pnpm/(?!(${esmPnpmPattern})@)`,
      '^.+\\.module\\.(css|sass|scss)$',
    ],
    transform: {
      '\\.css\\.ts$': '@vanilla-extract/jest-transform',
      ...config.transform,
    },
  };
};
