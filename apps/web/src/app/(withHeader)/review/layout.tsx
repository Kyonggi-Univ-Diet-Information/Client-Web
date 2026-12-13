import type { ReactNode } from 'react';

import { PageContainer } from '@/shared/ui';

export default function ReviewLayout({ children }: { children: ReactNode }) {
  return <PageContainer>{children}</PageContainer>;
}
