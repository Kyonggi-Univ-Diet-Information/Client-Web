import type { ReactNode } from 'react';

import { cn } from '@/shared/lib';

import { pageContainer } from './PageContainer.css';

export default function PageContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div id='page-container' className={cn(pageContainer, className)}>
      {children}
    </div>
  );
}
