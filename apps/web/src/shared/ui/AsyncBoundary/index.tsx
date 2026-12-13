import { Suspense, type ComponentType, type ReactNode } from 'react';

import ErrorBoundary, { type ErrorFallbackProps } from '../../lib/ErrorBoundary';

export default function AsyncBoundary({
  children,
  pendingFallback,
  rejectedFallback,
}: {
  children: ReactNode;
  pendingFallback?: ReactNode;
  rejectedFallback: ComponentType<ErrorFallbackProps>;
}) {
  return (
    <ErrorBoundary fallback={rejectedFallback}>
      <Suspense fallback={pendingFallback}>{children}</Suspense>
    </ErrorBoundary>
  );
}
