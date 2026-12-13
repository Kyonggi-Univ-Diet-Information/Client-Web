import { act } from '@testing-library/react';

import { useAppBarStore } from './appBarStore';

describe('useAppBarStore', () => {
  afterEach(() => {
    act(() => useAppBarStore.getState().setTitle(null));
  });

  it('처음에는 제목이 없다', () => {
    expect(useAppBarStore.getState().title).toBeNull();
  });

  it('setTitle로 제목을 바꾸고 null로 지울 수 있다', () => {
    act(() => useAppBarStore.getState().setTitle('내 리뷰'));
    expect(useAppBarStore.getState().title).toBe('내 리뷰');

    act(() => useAppBarStore.getState().setTitle(null));
    expect(useAppBarStore.getState().title).toBeNull();
  });
});
