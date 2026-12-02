import type { ReactNode } from 'react';

import { cn } from '@/shared/lib';

export default function PageContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      id='page-container'
      className={cn(
        'scrollbar-hide absolute inset-0 flex flex-col gap-8 overflow-x-visible overflow-y-scroll pt-safe-4rem pb-safe-5rem bg-white focus:outline-none lg:px-page-center',
        className,
      )}
    >
      {children}
    </div>
  );
}
