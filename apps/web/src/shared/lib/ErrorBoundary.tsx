'use client';

import { Component, type ComponentType, type ErrorInfo, type ReactNode } from 'react';

export type ErrorFallbackProps = { error: Error; reset: () => void };

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ComponentType<ErrorFallbackProps>;
}

interface ErrorBoundaryState {
  error: Error | null;
}

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  reset = () => {
    this.setState({ error: null });
  };

  override render() {
    const { error } = this.state;
    const { fallback: Fallback, children } = this.props;

    if (error) return <Fallback error={error} reset={this.reset} />;

    return children;
  }
}
