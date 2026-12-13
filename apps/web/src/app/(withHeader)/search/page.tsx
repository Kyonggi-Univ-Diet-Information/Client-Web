import { Suspense } from 'react';

import { SearchInput } from '@/page/search';

import { inputFallback } from './page.css';

export default function SearchPage() {
  return (
    <Suspense fallback={<div className={inputFallback} />}>
      <SearchInput />
    </Suspense>
  );
}
