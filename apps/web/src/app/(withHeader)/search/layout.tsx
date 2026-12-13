import type { ReactNode } from 'react';

import { PageContainer } from '@/widgets/layout';

import { searchContainer } from './layout.css';

export default function SearchLayout({ children }: { children: ReactNode }) {
  return <PageContainer className={searchContainer}>{children}</PageContainer>;
}
