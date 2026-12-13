import { type ReactNode, Suspense } from 'react';

import { SearchInput } from '@/page/search';

import * as styles from './layout.css';

export default function SearchResultLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className={styles.container}>
      <Suspense fallback={<div className={styles.inputFallback} />}>
        <SearchInput />
      </Suspense>
      <div className={styles.scrollArea}>{children}</div>
    </div>
  );
}
