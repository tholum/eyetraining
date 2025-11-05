import 'reflect-metadata';
import type { DataSourceOptions } from 'typeorm';
import { DataSource } from 'typeorm';

import { User } from './entities/User';

// Get database URL from environment
const databaseUrl = process.env['DATABASE_URL'] ?? 'sqlite:./database.sqlite';

// Common configuration for all database types
const commonConfig: Partial<DataSourceOptions> = {
  // IMPORTANT: Always use migrations, never synchronize in production
  synchronize: false,
  logging: process.env['DB_LOGGING'] === 'true' || false,
  entities: [User],
  migrations: ['src/lib/db/migrations/*.ts'],
  subscribers: [],
};

// Parse DATABASE_URL and create configuration
let dataSourceConfig: DataSourceOptions;

if (databaseUrl.startsWith('postgres://') || databaseUrl.startsWith('postgresql://')) {
  // PostgreSQL configuration
  dataSourceConfig = {
    ...commonConfig,
    type: 'postgres',
    url: databaseUrl,
  } as DataSourceOptions;
} else {
  // SQLite configuration (default)
  // Remove "sqlite:" prefix if present
  const databasePath = databaseUrl.replace(/^sqlite:/, '');
  dataSourceConfig = {
    ...commonConfig,
    type: 'better-sqlite3',
    database: databasePath,
  } as DataSourceOptions;
}

export const AppDataSource = new DataSource(dataSourceConfig);
