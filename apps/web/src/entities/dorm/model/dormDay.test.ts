import { isWeekend } from './dormDay';

describe('isWeekend', () => {
  it('토요일과 일요일은 주말이다', () => {
    expect(isWeekend('SATURDAY')).toBe(true);
    expect(isWeekend('SUNDAY')).toBe(true);
  });

  it('평일은 주말이 아니다', () => {
    expect(isWeekend('MONDAY')).toBe(false);
    expect(isWeekend('FRIDAY')).toBe(false);
  });
});
