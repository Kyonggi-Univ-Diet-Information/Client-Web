'use client';

import useSWR from 'swr';

import { authKeys } from '@/shared/lib';

import { getIsAuthenticatedAction } from '../api/getIsAuthenticatedAction';

export function useAuth() {
  const { data, error, isLoading, mutate } = useSWR(
    authKeys.status(),
    () => getIsAuthenticatedAction(),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      dedupingInterval: 1000 * 60 * 60 * 24,
    },
  );

  return {
    isAuthenticated: data?.isAuthenticated ?? false,
    isLoading,
    error,
    refresh: mutate,
  };
}
