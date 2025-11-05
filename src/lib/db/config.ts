import "reflect-metadata";
import { DataSource, DataSourceOptions } from "typeorm";
import { User } from "./entities/User";

// Get database URL from environment
const databaseUrl = process.env.DATABASE_URL || "sqlite:./database.sqlite";

// Common configuration for all database types
const commonConfig: Partial<DataSourceOptions> = {
  synchronize: true, // Auto-create tables (disable in production)
  logging: false,
  entities: [User],
  migrations: [],
  subscribers: [],
};

// Parse DATABASE_URL and create configuration
let dataSourceConfig: DataSourceOptions;

if (databaseUrl.startsWith("postgres://") || databaseUrl.startsWith("postgresql://")) {
  // PostgreSQL configuration
  dataSourceConfig = {
    ...commonConfig,
    type: "postgres",
    url: databaseUrl,
  } as DataSourceOptions;
} else {
  // SQLite configuration (default)
  // Remove "sqlite:" prefix if present
  const databasePath = databaseUrl.replace(/^sqlite:/, "");
  dataSourceConfig = {
    ...commonConfig,
    type: "better-sqlite3",
    database: databasePath,
  } as DataSourceOptions;
}

export const AppDataSource = new DataSource(dataSourceConfig);
