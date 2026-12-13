import type { ReactNode } from 'react';

import { PageContainer } from '@/shared/ui';

import { searchContainer } from './layout.css';

export default function SearchLayout({ children }: { children: ReactNode }) {
  return <PageContainer className={searchContainer}>{children}</PageContainer>;
}
