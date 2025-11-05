/**
 * User Repository
 *
 * Custom repository methods for User entity.
 * Extends TypeORM repository with custom query methods.
 */
import type { Repository } from 'typeorm';

import { User, UserRole } from '../entities/User';
import { getDataSource } from '../init';

/**
 * Get User repository with custom methods
 */
export function getUserRepository(): Repository<User> & UserRepositoryCustomMethods {
  const dataSource = getDataSource();

  return dataSource.getRepository(User).extend({
    /**
     * Find user by email
     *
     * @param email - User email
     * @returns User or null
     */
    async findByEmail(email: string): Promise<User | null> {
      return this.findOne({ where: { email } });
    },

    /**
     * Find user by username
     *
     * @param username - Username
     * @returns User or null
     */
    async findByUsername(username: string): Promise<User | null> {
      return this.findOne({ where: { username } });
    },

    /**
     * Find all active users
     *
     * @returns Array of active users
     */
    async findActiveUsers(): Promise<User[]> {
      return this.find({
        where: { role: UserRole.USER },
        select: ['id', 'email', 'username', 'role', 'createdAt'],
        order: { createdAt: 'DESC' },
      });
    },

    /**
     * Find all admin users
     *
     * @returns Array of admin users
     */
    async findAdmins(): Promise<User[]> {
      return this.find({
        where: { role: UserRole.ADMIN },
        select: ['id', 'email', 'username', 'role'],
      });
    },

    /**
     * Check if email exists
     *
     * @param email - Email to check
     * @returns True if email exists
     */
    async emailExists(email: string): Promise<boolean> {
      const count = await this.count({ where: { email } });
      return count > 0;
    },

    /**
     * Check if username exists
     *
     * @param username - Username to check
     * @returns True if username exists
     */
    async usernameExists(username: string): Promise<boolean> {
      const count = await this.count({ where: { username } });
      return count > 0;
    },

    /**
     * Get user count
     *
     * @returns Total number of users
     */
    async getUserCount(): Promise<number> {
      return this.count();
    },

    /**
     * Find users with pagination
     *
     * @param page - Page number (1-indexed)
     * @param perPage - Items per page
     * @returns Paginated users and total count
     */
    async findPaginated(page = 1, perPage = 20) {
      const [users, total] = await this.findAndCount({
        select: ['id', 'email', 'username', 'role', 'createdAt'],
        skip: (page - 1) * perPage,
        take: perPage,
        order: { createdAt: 'DESC' },
      });

      return {
        users,
        meta: {
          page,
          perPage,
          total,
          totalPages: Math.ceil(total / perPage),
        },
      };
    },
  });
}

/**
 * Custom methods added to the User repository
 */
interface UserRepositoryCustomMethods {
  findByEmail(email: string): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  findActiveUsers(): Promise<User[]>;
  findAdmins(): Promise<User[]>;
  emailExists(email: string): Promise<boolean>;
  usernameExists(username: string): Promise<boolean>;
  getUserCount(): Promise<number>;
  findPaginated(
    page?: number,
    perPage?: number,
  ): Promise<{
    users: User[];
    meta: {
      page: number;
      perPage: number;
      total: number;
      totalPages: number;
    };
  }>;
}

/**
 * Export type for repository
 */
export type UserRepository = Repository<User> & UserRepositoryCustomMethods;
