/** @type {import('@commitlint/types').UserConfig} */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Allowed commit types
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'refactor', 'style', 'test', 'chore', 'ci', 'docs'],
    ],
    // Scope must be lowercase package/app name when present
    'scope-enum': [
      2,
      'always',
      ['web', 'land', 'design-system', 'config'],
    ],
    // scope is optional
    'scope-empty': [0],
    // Disable case rules — subject is in Korean
    'subject-case': [0],
    // Disable period rule — Korean sentences don't end with periods
    'subject-full-stop': [0],
    // Disable line length rules — Korean characters are wider
    'header-max-length': [0],
    'body-max-line-length': [0],
    'footer-max-line-length': [0],
  },
};
