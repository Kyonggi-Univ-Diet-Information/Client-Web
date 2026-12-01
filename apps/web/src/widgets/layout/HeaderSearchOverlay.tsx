'use client';

import { Search, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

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
    // eslint-disable-next-line tailwindcss/no-arbitrary-value
    <div className='fixed inset-0 z-[60]'>
      <button
        type='button'
        onClick={onClose}
        className='absolute inset-0 bg-black/20'
        aria-label='닫기'
      />
      <div className='absolute inset-x-0 top-0 rounded-b-2xl bg-white pt-(--safe-area-top) pb-4 shadow-lg'>
        <form
          onSubmit={e => {
            e.preventDefault();
            search(query);
          }}
          className='md:px-gutter px-5 pt-4'
        >
          <div className='flex items-center gap-2.5 rounded-lg border-2 border-grey-100 px-4 py-3.5'>
            <Search size={18} className='shrink-0 text-grey-400' />
            <input
              autoFocus
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder='검색어를 입력하세요'
              className='w-full text-sm text-grey-900 placeholder:text-grey-400 focus:outline-none'
            />
          </div>
        </form>

        {recentSearches.length > 0 && (
          <div className='flex flex-col'>
            <p className='md:px-gutter px-6 py-2.5 text-body-sm font-semibold text-grey-500'>
              최근 검색어
            </p>
            <div className='md:px-gutter flex flex-wrap gap-2 px-5'>
              {recentSearches.map(term => (
                <div
                  key={term}
                  className='flex items-center gap-0.5 rounded-lg bg-grey-100 py-2 pr-2 pl-3'
                >
                  <button
                    type='button'
                    onClick={() => search(term)}
                    className='text-body-sm font-medium text-grey-900'
                  >
                    {term}
                  </button>
                  <button
                    type='button'
                    onClick={() => handleRemove(term)}
                    aria-label={`${term} 삭제`}
                    className='text-grey-400'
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
