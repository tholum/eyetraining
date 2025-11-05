/**
 * User Validation Schemas
 *
 * Zod schemas for validating user-related data in API routes.
 * These schemas enforce data integrity at the API boundary.
 */
import { z } from 'zod';

/**
 * Schema for creating a new user
 */
export const createUserSchema = z.object({
  email: z.email().max(255),
  password: z.string().min(8, 'Password must be at least 8 characters').max(100),
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(50)
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      'Username can only contain letters, numbers, hyphens, and underscores',
    ),
  role: z.enum(['admin', 'user']).default('user'),
});

/**
 * Schema for updating a user (all fields optional)
 */
export const updateUserSchema = createUserSchema
  .partial()
  .omit({ password: true }) // Don't allow password updates through this schema
  .extend({
    // Add any update-specific fields here
  });

/**
 * Schema for updating password
 */
export const updatePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(8, 'New password must be at least 8 characters').max(100),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

/**
 * Schema for user ID parameter validation
 */
export const userIdSchema = z.object({
  id: z.string().regex(/^\d+$/, 'Invalid user ID').transform(Number),
});

/**
 * TypeScript types inferred from schemas
 */
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type UpdatePasswordInput = z.infer<typeof updatePasswordSchema>;
export type UserIdParams = z.infer<typeof userIdSchema>;
