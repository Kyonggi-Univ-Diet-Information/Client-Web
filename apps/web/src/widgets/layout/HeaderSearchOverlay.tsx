'use client';

import { Search, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import * as styles from './HeaderSearchOverlay.css';
import {
  addRecentSearch,
  getRecentSearches,
  removeRecentSearch,
} from './recentSearches';

export default function HeaderSearchOverlay({
  onClose,
}: {
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    setRecentSearches(getRecentSearches());
  }, []);

  const search = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;

    setRecentSearches(addRecentSearch(trimmed));
    onClose();
    router.push(`/search/result?q=${encodeURIComponent(trimmed)}`);
  };

  const handleRemove = (term: string) => {
    setRecentSearches(removeRecentSearch(term));
  };

  // 헤더가 fixed·z-50 스태킹 컨텍스트라 내부에 그리면 BottomNavBar(z-50) 아래로 깔려요
  return createPortal(
    <div className={styles.overlay}>
      <button
        type='button'
        onClick={onClose}
        className={styles.backdrop}
        aria-label='닫기'
      />
      <div className={styles.panel}>
        <form
          onSubmit={e => {
            e.preventDefault();
            search(query);
          }}
          className={styles.form}
        >
          <div className={styles.field}>
            <Search size={18} className={styles.searchIcon} />
            <input
              autoFocus
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder='검색어를 입력하세요'
              className={styles.input}
            />
          </div>
        </form>

        {recentSearches.length > 0 && (
          <div className={styles.recent}>
            <p className={styles.recentTitle}>최근 검색어</p>
            <div className={styles.recentList}>
              {recentSearches.map(term => (
                <div key={term} className={styles.recentItem}>
                  <button
                    type='button'
                    onClick={() => search(term)}
                    className={styles.recentTerm}
                  >
                    {term}
                  </button>
                  <button
                    type='button'
                    onClick={() => handleRemove(term)}
                    aria-label={`${term} 삭제`}
                    className={styles.removeButton}
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
