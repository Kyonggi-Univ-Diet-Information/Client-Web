'use server';

import { AuthService } from '@/shared/lib';

export async function getIsAuthenticatedAction() {
  try {
    const isAuthenticated = await AuthService.isAuthenticated();

    return {
      isAuthenticated,
    };
  } catch (error) {
    console.error('Check auth error:', error);
    return {
      isAuthenticated: false,
    };
  }
}
