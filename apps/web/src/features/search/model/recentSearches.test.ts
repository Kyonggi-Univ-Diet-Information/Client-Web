import {
  addRecentSearch,
  getRecentSearches,
  removeRecentSearch,
} from './recentSearches';

describe('recentSearches', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('저장된 값이 없으면 빈 배열을 반환한다', () => {
    expect(getRecentSearches()).toEqual([]);
  });

  it('저장된 값이 JSON이 아니면 빈 배열을 반환한다', () => {
    localStorage.setItem('recentSearches', '{broken');

    expect(getRecentSearches()).toEqual([]);
  });

  it('검색어를 앞뒤 공백을 지워 맨 앞에 추가한다', () => {
    addRecentSearch('돈까스');
    const result = addRecentSearch('  라면  ');

    expect(result).toEqual(['라면', '돈까스']);
    expect(getRecentSearches()).toEqual(['라면', '돈까스']);
  });

  it('이미 있는 검색어는 중복 없이 맨 앞으로 옮긴다', () => {
    addRecentSearch('돈까스');
    addRecentSearch('라면');

    expect(addRecentSearch('돈까스')).toEqual(['돈까스', '라면']);
  });

  it('빈 검색어는 저장하지 않는다', () => {
    addRecentSearch('돈까스');

    expect(addRecentSearch('   ')).toEqual(['돈까스']);
  });

  it('최대 8개까지만 보관한다', () => {
    for (let i = 1; i <= 10; i++) addRecentSearch(`메뉴${i}`);

    const result = getRecentSearches();
    expect(result).toHaveLength(8);
    expect(result[0]).toBe('메뉴10');
    expect(result).not.toContain('메뉴2');
  });

  it('검색어를 삭제한다', () => {
    addRecentSearch('돈까스');
    addRecentSearch('라면');

    expect(removeRecentSearch('돈까스')).toEqual(['라면']);
    expect(getRecentSearches()).toEqual(['라면']);
  });
});
