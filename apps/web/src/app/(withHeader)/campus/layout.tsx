import type { ReactNode } from 'react';

import { PageContainer } from '@/widgets/layout';

import { campusContainer } from './layout.css';

export default function CampusLayout({ children }: { children: ReactNode }) {
  return <PageContainer className={campusContainer}>{children}</PageContainer>;
}
