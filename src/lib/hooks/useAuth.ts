/**
 * Authentication Hook
 *
 * Custom hook for accessing authentication state and user information.
 */

'use client';

import { useSession } from 'next-auth/react';

/**
 * Hook to access authentication state
 *
 * @returns Authentication state and user information
 *
 * @example
 * function Dashboard() {
 *   const { user, isAuthenticated, isLoading } = useAuth();
 *
 *   if (isLoading) return <div>Loading...</div>;
 *   if (!isAuthenticated) return <div>Please sign in</div>;
 *
 *   return <div>Welcome {user.email}</div>;
 * }
 */
export function useAuth() {
  const session = useSession();

  return {
    /**
     * Current user object (null if not authenticated)
     */
    user: session.data?.user ?? null,

    /**
     * Whether the user is authenticated
     */
    isAuthenticated: session.status === 'authenticated',

    /**
     * Whether the authentication state is loading
     */
    isLoading: session.status === 'loading',

    /**
     * Whether the user is an admin
     */
    isAdmin: session.data?.user?.role === 'admin',

    /**
     * Raw session object
     */
    session: session.data,

    /**
     * Session status ('loading' | 'authenticated' | 'unauthenticated')
     */
    status: session.status,
  };
}
