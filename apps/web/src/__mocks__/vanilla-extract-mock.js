/**
 * Jest 환경에서 vanilla-extract .css.ts 파일을 처리하는 mock이에요.
 * style() → 빈 문자열, recipe() → variants를 처리하는 함수를 반환해요.
 * 클래스명 자체는 테스트에서 검증하지 않으므로 빈 문자열이어도 돼요.
 */

let counter = 0;
const uid = () => `ve_${++counter}`;

const style = () => uid();
const globalStyle = () => {};
const keyframes = () => uid();
const createGlobalTheme = () => {};

const recipe = (config) => {
  const fn = (variants = {}) => {
    const classes = [];

    if (config.base) {
      classes.push(uid());
    }

    if (config.variants && variants) {
      for (const [group, value] of Object.entries(variants)) {
        if (value !== undefined && config.variants[group] && config.variants[group][value]) {
          classes.push(uid());
        }
      }
    }

    if (config.compoundVariants) {
      for (const compound of config.compoundVariants) {
        const matches = Object.entries(compound.variants || {}).every(
          ([k, v]) => variants[k] === v
        );
        if (matches) classes.push(uid());
      }
    }

    return classes.join(' ');
  };

  fn.variants = () => ({});

  return fn;
};

module.exports = new Proxy(
  { style, globalStyle, keyframes, createGlobalTheme, recipe },
  {
    get(target, prop) {
      if (prop in target) return target[prop];
      // 알 수 없는 export는 빈 문자열 반환 (style() 결과로 취급)
      return () => uid();
    },
  },
);
