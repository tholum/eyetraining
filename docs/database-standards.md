# Database Standards

> **ORM**: TypeORM 0.3.x
> **Databases**: PostgreSQL (production), SQLite (development)

This document outlines database design principles, naming conventions, migration practices, and TypeORM usage standards for this project.

## Table of Contents

- [Naming Conventions](#naming-conventions)
- [Entity Design](#entity-design)
- [Relationships](#relationships)
- [Migrations](#migrations)
- [Indexes](#indexes)
- [Data Types](#data-types)
- [Validation](#validation)
- [Best Practices](#best-practices)

---

## Naming Conventions

### Tables

**Format**: `lowercase_plural` with `snake_case`

```typescript
// ✅ Good
@Entity('users')
@Entity('job_applications')
@Entity('user_settings')

// ❌ Bad
@Entity('User')              // PascalCase
@Entity('user')              // Singular
@Entity('JobApplications')   // PascalCase
@Entity('job-applications')  // kebab-case
```

### Columns

**Format**: `snake_case`

```typescript
// ✅ Good
@Column({ name: 'first_name' })
firstName!: string;

@Column({ name: 'created_at' })
createdAt!: Date;

@Column({ name: 'is_active' })
isActive!: boolean;

// ❌ Bad
@Column({ name: 'firstName' })   // camelCase
@Column({ name: 'FirstName' })   // PascalCase
```

**Note**: TypeORM automatically converts camelCase property names to snake_case column names, but it's better to be explicit for clarity.

### Primary Keys

**Standard**: Use `id` as the primary key

```typescript
@PrimaryGeneratedColumn()
id!: number;
```

**Use auto-incrementing integers** unless you have a specific reason for UUIDs.

### Foreign Keys

**Format**: `{table_singular}_id`

```sql
user_id           -- References users table
company_id        -- References companies table
job_application_id  -- References job_applications table
```

```typescript
@ManyToOne(() => User)
@JoinColumn({ name: 'user_id' })
user!: User;
```

### Timestamps

**Use these standard timestamp fields**:

```typescript
@CreateDateColumn({ name: 'created_at' })
createdAt!: Date;

@UpdateDateColumn({ name: 'updated_at' })
updatedAt!: Date;

@DeleteColumn({ name: 'deleted_at', nullable: true })
deletedAt?: Date;  // For soft deletes
```

### Boolean Columns

**Prefix with** `is_`, `has_`, `can_`, or `should_`

```typescript
is_active;
is_verified;
has_profile;
can_edit;
should_notify;
```

---

## Entity Design

### Entity Structure

```typescript
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';

@Entity('users')
export class User {
  // Primary Key
  @PrimaryGeneratedColumn()
  id!: number;

  // Basic Fields
  @Column({ unique: true, length: 255 })
  email!: string;

  @Column({ name: 'first_name', length: 100 })
  firstName!: string;

  @Column({ name: 'last_name', length: 100 })
  lastName!: string;

  // Password (hashed)
  @Column({ select: false }) // Don't select by default
  password!: string;

  // Enums
  @Column({ type: 'text', default: UserRole.USER })
  role!: UserRole;

  // Booleans
  @Column({ name: 'is_active', default: true })
  isActive!: boolean;

  // Timestamps
  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  // Relationships
  @OneToMany(() => JobApplication, (jobApp) => jobApp.user)
  jobApplications!: Relation<JobApplication[]>;
}
```

### Required Patterns

#### 1. **Use definite assignment** (`!`) for all columns

```typescript
// ✅ Good
@Column()
email!: string;

// ❌ Bad
@Column()
email: string;  // TypeScript error with strictPropertyInitialization
```

#### 2. **Use `Relation<T>` type for relationships** (TypeORM 0.3+)

```typescript
import type { Relation } from 'typeorm';

// ✅ Good
@OneToMany(() => Post, (post) => post.user)
posts!: Relation<Post[]>;

// ❌ Bad
@OneToMany(() => Post, (post) => post.user)
posts!: Post[];  // Can cause circular dependency issues
```

#### 3. **Always specify column names explicitly** when they differ from property names

```typescript
// ✅ Good
@Column({ name: 'first_name' })
firstName!: string;

// ⚠️ Acceptable but less explicit
@Column()
firstName!: string;  // TypeORM converts to "first_name" automatically
```

#### 4. **Use enums for fixed value sets**

```typescript
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest',
}

@Column({ type: 'text', default: UserRole.USER })
role!: UserRole;
```

---

## Relationships

### One-to-Many / Many-to-One

```typescript
// Parent entity (One)
@Entity('users')
export class User {
  @OneToMany(() => JobApplication, (jobApp) => jobApp.user)
  jobApplications!: Relation<JobApplication[]>;
}

// Child entity (Many)
@Entity('job_applications')
export class JobApplication {
  @ManyToOne(() => User, (user) => user.jobApplications)
  @JoinColumn({ name: 'user_id' })
  user!: Relation<User>;

  @Column({ name: 'user_id' })
  userId!: number; // Store FK explicitly for queries
}
```

**Best Practice**: Store the foreign key column explicitly (`userId`) even though TypeORM creates it automatically. This allows querying without loading the relation.

### Many-to-Many

```typescript
// User entity
@Entity('users')
export class User {
  @ManyToMany(() => Role, (role) => role.users)
  @JoinTable({
    name: 'user_roles', // Junction table name
    joinColumn: { name: 'user_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'role_id', referencedColumnName: 'id' },
  })
  roles!: Relation<Role[]>;
}

// Role entity
@Entity('roles')
export class Role {
  @ManyToMany(() => User, (user) => user.roles)
  users!: Relation<User[]>;
}
```

**Junction table naming**: `{table1}_{table2}` (alphabetical order)

### One-to-One

```typescript
@Entity('users')
export class User {
  @OneToOne(() => Profile, (profile) => profile.user)
  profile!: Relation<Profile>;
}

@Entity('profiles')
export class Profile {
  @OneToOne(() => User, (user) => user.profile)
  @JoinColumn({ name: 'user_id' })
  user!: Relation<User>;

  @Column({ name: 'user_id', unique: true })
  userId!: number;
}
```

**Best Practice**: Put `@JoinColumn` on the side that should own the foreign key.

---

## Migrations

### Migration Naming

**Format**: `{timestamp}-{DescriptiveName}.ts`

```
migrations/
├── 1699123456789-CreateUsersTable.ts
├── 1699123567890-AddEmailIndexToUsers.ts
└── 1699123678901-CreateJobApplicationsTable.ts
```

### Migration Structure

```typescript
import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUsersTable1699123456789 implements MigrationInterface {
  name = 'CreateUsersTable1699123456789';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" SERIAL PRIMARY KEY,
        "email" VARCHAR(255) UNIQUE NOT NULL,
        "first_name" VARCHAR(100) NOT NULL,
        "last_name" VARCHAR(100) NOT NULL,
        "password" VARCHAR(255) NOT NULL,
        "role" TEXT DEFAULT 'user',
        "is_active" BOOLEAN DEFAULT true,
        "created_at" TIMESTAMP DEFAULT NOW(),
        "updated_at" TIMESTAMP DEFAULT NOW()
      )
    `);

    // Create indexes
    await queryRunner.query(`
      CREATE INDEX "idx_users_email" ON "users" ("email")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "idx_users_email"`);
    await queryRunner.query(`DROP TABLE "users"`);
  }
}
```

### Migration Best Practices

#### ✅ Do

- **Generate migrations** from entity changes:

  ```bash
  npm run migration:generate -- -n CreateUsersTable
  ```

- **Test migrations** in development before deploying:

  ```bash
  npm run migration:run
  npm run migration:revert  # Test rollback
  ```

- **Add indexes** in migrations, not just in entities
- **Use transactions** for data migrations
- **Keep migrations small** and focused

#### ❌ Don't

- **Never edit** existing migrations that have been deployed
- **Don't use** `synchronize: true` in production
- **Don't skip** the `down` method - always implement rollback
- **Don't perform** long-running operations in migrations

### Migration Commands

```json
// package.json scripts
{
  "scripts": {
    "migration:generate": "typeorm-ts-node-commonjs migration:generate",
    "migration:run": "typeorm-ts-node-commonjs migration:run",
    "migration:revert": "typeorm-ts-node-commonjs migration:revert",
    "migration:show": "typeorm-ts-node-commonjs migration:show"
  }
}
```

---

## Indexes

### When to Add Indexes

Add indexes for columns that are frequently used in:

- `WHERE` clauses
- `JOIN` conditions
- `ORDER BY` clauses
- Foreign keys (usually auto-indexed)

### Index Syntax

```typescript
@Entity('users')
@Index('idx_email', ['email']) // Single column
@Index('idx_user_role', ['userId', 'role']) // Composite
export class User {
  @Column({ unique: true })
  @Index() // Or add directly on column
  email!: string;

  @Column({ name: 'user_id' })
  @Index()
  userId!: number;
}
```

### Index Naming

**Format**: `idx_{table}_{column(s)}`

```
idx_users_email
idx_users_created_at
idx_job_applications_user_id_status
```

**Unique indexes**: `uniq_{table}_{column(s)}`

```
uniq_users_email
uniq_profiles_user_id
```

---

## Data Types

### PostgreSQL Type Mapping

| TypeScript Type    | PostgreSQL Type  | TypeORM Decorator                                 |
| ------------------ | ---------------- | ------------------------------------------------- |
| `string`           | `varchar`        | `@Column({ length: 255 })`                        |
| `string` (long)    | `text`           | `@Column('text')`                                 |
| `number` (integer) | `integer`        | `@Column('integer')`                              |
| `number` (decimal) | `decimal`        | `@Column('decimal', { precision: 10, scale: 2 })` |
| `boolean`          | `boolean`        | `@Column('boolean')`                              |
| `Date`             | `timestamp`      | `@Column('timestamp')`                            |
| `enum`             | `text` or `enum` | `@Column('text')` (we use text)                   |
| `object`           | `jsonb`          | `@Column('jsonb')`                                |
| `Buffer`           | `bytea`          | `@Column('bytea')`                                |

### SQLite Compatibility

When supporting both PostgreSQL and SQLite:

```typescript
// ✅ Use types compatible with both
@Column('text')  // Works in both
role!: UserRole;

// ⚠️ Avoid PostgreSQL-specific types in shared entities
@Column('jsonb')  // Only PostgreSQL - use 'json' for SQLite compat
metadata!: object;
```

### Column Lengths

Specify lengths for `varchar` columns:

```typescript
@Column({ length: 255 })     // Email, usernames
email!: string;

@Column({ length: 100 })     // Names
firstName!: string;

@Column({ length: 50 })      // Short identifiers
status!: string;

@Column('text')              // Long text, descriptions
description!: string;
```

---

## Validation

### Entity-Level Validation

**Use Zod schemas** in API routes, not class-validator decorators:

```typescript
// ❌ Don't do this
import { IsEmail, Length } from 'class-validator';

@Entity('users')
export class User {
  @IsEmail() // Don't use class-validator in entities
  @Column()
  email!: string;
}
```

```typescript
// ✅ Do this instead
// In lib/validations/user.ts
import { z } from 'zod';

export const createUserSchema = z.object({
  email: z.string().email(),
  firstName: z.string().min(1).max(100),
  password: z.string().min(8),
});

// In API route
export async function POST(req: Request) {
  const body = await req.json();
  const validated = createUserSchema.parse(body); // Validate here
  // ... save to database
}
```

**Why**: Validation should happen at the API boundary, not in the entity definition.

### Database Constraints

Use database constraints for data integrity:

```typescript
@Column({ unique: true, nullable: false })
email!: string;

@Column({ default: true })
isActive!: boolean;

@Column({ name: 'created_at', nullable: false })
@CreateDateColumn()
createdAt!: Date;
```

---

## Best Practices

### ✅ Do

1. **Use migrations** in production, never `synchronize: true`
2. **Always implement `down` methods** in migrations
3. **Add timestamps** (`createdAt`, `updatedAt`) to all tables
4. **Index foreign keys** and frequently queried columns
5. **Store foreign key columns explicitly** (`userId` alongside `user` relation)
6. **Use transactions** for operations that modify multiple tables
7. **Soft delete** when you need audit trails:

   ```typescript
   @DeleteDateColumn({ name: 'deleted_at' })
   deletedAt?: Date;
   ```

8. **Use enums** for fixed value sets
9. **Normalize data** - avoid redundancy
10. **Document complex queries** and migrations

### ❌ Don't

1. **Never use `synchronize: true`** in production
2. **Don't store sensitive data** in plain text (hash passwords)
3. **Don't use `select: false`** unnecessarily - impacts performance
4. **Don't create indexes** on every column (over-indexing)
5. **Don't use `CASCADE` deletes** without careful consideration
6. **Avoid `*` in queries** - select only needed columns:

   ```typescript
   // ❌ Bad
   const users = await userRepository.find();

   // ✅ Good
   const users = await userRepository.find({
     select: ['id', 'email', 'firstName'],
   });
   ```

7. **Don't load relations** unless needed:

   ```typescript
   // ❌ Bad - Always loads all job applications
   const user = await userRepository.findOne({
     where: { id: 1 },
     relations: ['jobApplications'],
   });

   // ✅ Good - Only load when needed
   const user = await userRepository.findOne({ where: { id: 1 } });
   ```

---

## Connection Configuration

### Development

```typescript
// lib/db/config.ts
import { DataSource } from 'typeorm';

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: './dev.db',
  entities: ['src/lib/db/entities/**/*.ts'],
  migrations: ['src/lib/db/migrations/**/*.ts'],
  synchronize: false, // Use migrations even in dev
  logging: true,
});
```

### Production

```typescript
export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: ['dist/lib/db/entities/**/*.js'],
  migrations: ['dist/lib/db/migrations/**/*.js'],
  synchronize: false, // NEVER true in production
  logging: false,
  ssl: { rejectUnauthorized: false },
});
```

---

## Repository Pattern

### Custom Repositories

```typescript
// lib/db/repositories/UserRepository.ts
import { AppDataSource } from '../config';
import { User } from '../entities/User';

export const UserRepository = AppDataSource.getRepository(User).extend({
  // Custom methods
  async findByEmail(email: string): Promise<User | null> {
    return this.findOne({ where: { email } });
  },

  async findActiveUsers(): Promise<User[]> {
    return this.find({
      where: { isActive: true },
      select: ['id', 'email', 'firstName', 'lastName'],
    });
  },
});
```

### Usage

```typescript
import { UserRepository } from '@/lib/db/repositories/UserRepository';

const user = await UserRepository.findByEmail('test@example.com');
const activeUsers = await UserRepository.findActiveUsers();
```

---

**Last Updated**: 2025-11-05
