import { renderHook } from '@testing-library/react';

import { useScrollRestoration } from './useScrollRestoration';

describe('useScrollRestoration', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    sessionStorage.clear();
    container = document.createElement('div');
    container.id = 'page-container';
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  it('saveScroll은 현재 스크롤 위치를 키별로 저장한다', () => {
    const { result } = renderHook(() => useScrollRestoration('home'));
    container.scrollTop = 320;

    result.current.saveScroll();

    expect(sessionStorage.getItem('scroll:home')).toBe('320');
  });

  it('저장된 위치가 있으면 마운트할 때 복원하고 저장값을 지운다', () => {
    sessionStorage.setItem('scroll:home', '480');

    renderHook(() => useScrollRestoration('home'));

    expect(container.scrollTop).toBe(480);
    expect(sessionStorage.getItem('scroll:home')).toBeNull();
  });

  it('다른 키의 저장값은 건드리지 않는다', () => {
    sessionStorage.setItem('scroll:review', '100');

    renderHook(() => useScrollRestoration('home'));

    expect(container.scrollTop).toBe(0);
    expect(sessionStorage.getItem('scroll:review')).toBe('100');
  });

  it('clearScroll은 저장값을 지운다', () => {
    sessionStorage.setItem('scroll:home', '100');
    container.remove();
    const { result } = renderHook(() => useScrollRestoration('home'));

    result.current.clearScroll();

    expect(sessionStorage.getItem('scroll:home')).toBeNull();
  });
});
