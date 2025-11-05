import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entities/User";

const databasePath = process.env.DATABASE_PATH || "./database.sqlite";

export const AppDataSource = new DataSource({
  type: "better-sqlite3",
  database: databasePath,
  synchronize: true, // Auto-create tables (disable in production)
  logging: false,
  entities: [User],
  migrations: [],
  subscribers: [],
});
