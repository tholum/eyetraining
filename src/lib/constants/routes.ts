/**
 * Application Routes
 *
 * Centralized route constants to avoid hardcoding paths throughout the application.
 */

/**
 * Public routes (accessible without authentication)
 */
export const PUBLIC_ROUTES = {
  HOME: '/',
  SIGN_IN: '/signin',
  SIGN_UP: '/signup',
} as const;

/**
 * Protected routes (require authentication)
 */
export const PROTECTED_ROUTES = {
  DASHBOARD: '/dashboard',
  USERS: '/dashboard/users',
  SETTINGS: '/dashboard/settings',
  PROFILE: '/dashboard/profile',
} as const;

/**
 * API routes
 */
export const API_ROUTES = {
  AUTH: '/api/auth',
  USERS: '/api/users',
  USER_BY_ID: (id: number): string => `/api/users/${String(id)}`,
} as const;

/**
 * Default redirect after sign in
 */
export const DEFAULT_SIGN_IN_REDIRECT = PROTECTED_ROUTES.DASHBOARD;

/**
 * Default redirect after sign out
 */
export const DEFAULT_SIGN_OUT_REDIRECT = PUBLIC_ROUTES.SIGN_IN;

/**
 * Routes that don't require authentication
 */
export const PUBLIC_ROUTE_PATHS = Object.values(PUBLIC_ROUTES);

/**
 * Routes that require authentication
 */
export const PROTECTED_ROUTE_PATHS = Object.values(PROTECTED_ROUTES);
