'use client';

import { CircleX, SearchIcon } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

import * as styles from './SearchInput.css';

export default function SearchInput() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState('');

  const q = searchParams.get('q');

  useEffect(() => {
    if (q) {
      setSearch(q);
    }
  }, [q]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!search || q === search) return;
    const params = new URLSearchParams(searchParams);
    params.set('q', search);
    router.replace(`/search/result?${params.toString()}`);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <SearchIcon size={18} className={styles.searchIcon} />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          className={styles.input}
          type='search'
          enterKeyHint='search'
          placeholder='검색어를 입력해주세요.'
        />
        {search && (
          <button
            type='button'
            onClick={() => setSearch('')}
            aria-label='검색어 지우기'
            className={styles.clearButton}
          >
            <CircleX size={22} className={styles.clearIcon} />
          </button>
        )}
      </div>
    </form>
  );
}
