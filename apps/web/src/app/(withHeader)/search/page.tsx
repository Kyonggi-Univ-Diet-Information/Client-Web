import { Suspense } from 'react';

import { SearchInput } from '@/page/search';

export default function SearchPage() {
  return (
    // eslint-disable-next-line tailwindcss/no-arbitrary-value
    <Suspense fallback={<div className='h-[68px]' />}>
      <SearchInput />
    </Suspense>
  );
}
