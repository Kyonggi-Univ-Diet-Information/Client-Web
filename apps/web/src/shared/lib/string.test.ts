import { cn } from './string';

describe('cn', () => {
  it('클래스 이름을 공백으로 합친다', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('falsy 값은 건너뛰고 조건부 객체를 처리한다', () => {
    expect(cn('a', false, null, undefined, { b: true, c: false })).toBe('a b');
  });
});
