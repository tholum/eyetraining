# Folder Structure

> **Framework**: Next.js 16 App Router

This document defines the standard folder structure for this project. Following this structure ensures consistency, maintainability, and follows Next.js best practices.

## Table of Contents

- [Project Root](#project-root)
- [Source Directory (`/src`)](#source-directory-src)
- [App Directory (`/src/app`)](#app-directory-srcapp)
- [Components (`/src/components`)](#components-srccomponents)
- [Library (`/src/lib`)](#library-srclib)
- [Types (`/src/types`)](#types-srctypes)
- [Public Assets](#public-assets)
- [Configuration Files](#configuration-files)

---

## Project Root

```
job-management/
├── .next/                  # Next.js build output (auto-generated, gitignored)
├── node_modules/           # Dependencies (gitignored)
├── public/                 # Static assets
├── src/                    # Source code (main application)
├── docs/                   # Project documentation
├── .env                    # Environment variables (gitignored)
├── .env.example            # Example environment variables
├── .eslintrc.js            # ESLint configuration
├── .prettierrc             # Prettier configuration
├── .editorconfig           # Editor configuration
├── .gitignore              # Git ignore rules
├── next.config.js          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies and scripts
└── README.md               # Project overview
```

---

## Source Directory (`/src`)

All application code lives in the `src/` directory:

```
src/
├── app/                    # Next.js App Router (pages, layouts, API routes)
├── components/             # Reusable React components
├── lib/                    # Business logic, utilities, database
├── types/                  # TypeScript type definitions
├── theme/                  # MUI theme configuration
└── middleware.ts           # Next.js middleware (auth, etc.)
```

---

## App Directory (`/src/app`)

Next.js 16 App Router structure. Uses file-based routing.

### Structure

```
app/
├── (auth)/                 # Route group - authentication pages
│   ├── signin/
│   │   └── page.tsx        # /signin route
│   └── signup/
│       └── page.tsx        # /signup route
├── (dashboard)/            # Route group - protected dashboard
│   ├── layout.tsx          # Shared dashboard layout
│   ├── page.tsx            # /dashboard route
│   ├── users/
│   │   └── page.tsx        # /dashboard/users route
│   └── settings/
│       └── page.tsx        # /dashboard/settings route
├── api/                    # API routes
│   ├── auth/
│   │   └── [...nextauth]/
│   │       └── route.ts    # NextAuth handler
│   └── users/
│       └── route.ts        # /api/users endpoint
├── layout.tsx              # Root layout (wraps entire app)
├── page.tsx                # Home page (/)
├── globals.css             # Global styles
└── not-found.tsx           # 404 page
```

### Conventions

#### Route Groups

Use parentheses for route groups that **don't affect the URL**:

```
app/(auth)/signin/page.tsx → /signin  (not /auth/signin)
```

**When to use**:

- Grouping pages with shared layouts
- Organizing related pages
- Applying different layouts to different sections

#### Special Files

| File            | Purpose                        | Required        |
| --------------- | ------------------------------ | --------------- |
| `page.tsx`      | Page component (creates route) | Yes (for route) |
| `layout.tsx`    | Shared layout                  | No              |
| `loading.tsx`   | Loading UI (Suspense fallback) | No              |
| `error.tsx`     | Error boundary                 | No              |
| `not-found.tsx` | 404 page                       | No              |
| `route.ts`      | API route handler              | Yes (for API)   |

#### Dynamic Routes

```
app/users/[id]/page.tsx           # /users/:id
app/posts/[...slug]/page.tsx      # /posts/* (catch-all)
app/blog/[[...slug]]/page.tsx     # /blog/* (optional catch-all)
```

---

## Components (`/src/components`)

Reusable React components organized by category.

### Structure

```
components/
├── ui/                     # Base UI components (buttons, inputs, cards)
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Card.tsx
│   └── Modal.tsx
├── forms/                  # Form-related components
│   ├── UserForm.tsx
│   ├── LoginForm.tsx
│   └── fields/
│       ├── TextField.tsx
│       └── SelectField.tsx
├── layouts/                # Layout components
│   ├── DashboardLayout.tsx
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   └── Footer.tsx
├── features/               # Feature-specific components
│   ├── users/
│   │   ├── UserCard.tsx
│   │   ├── UserList.tsx
│   │   └── UserAvatar.tsx
│   └── jobs/
│       ├── JobCard.tsx
│       └── JobList.tsx
├── providers/              # Context providers
│   ├── SessionProvider.tsx
│   └── ThemeProvider.tsx
└── shared/                 # Shared/common components
    ├── ErrorBoundary.tsx
    └── LoadingSpinner.tsx
```

### Conventions

#### Component Organization

**Base UI Components** (`ui/`):

- Generic, reusable components
- No business logic
- Can be used across features
- Examples: Button, Input, Card, Modal

**Feature Components** (`features/`):

- Specific to a feature domain
- May contain business logic
- Examples: UserCard, JobList

**Form Components** (`forms/`):

- Form-related components
- Can include validation logic
- Examples: LoginForm, UserForm

#### Component Files

Each component should be in its own file:

```typescript
// ✅ Good - UserCard.tsx
export function UserCard({ user }: UserCardProps) {
  return <Card>...</Card>;
}

// ❌ Bad - Don't export multiple components from one file
export function UserCard() {}
export function UserList() {}  // Should be in UserList.tsx
```

#### Index Files

**Avoid index files** for components. Be explicit:

```typescript
// ❌ Bad
import { Button } from '@/components/ui';

// ✅ Good
import { Button } from '@/components/ui/Button';
```

---

## Library (`/src/lib`)

Business logic, utilities, database, and non-UI code.

### Structure

```
lib/
├── db/                     # Database layer
│   ├── entities/           # TypeORM entities
│   │   ├── User.ts
│   │   └── JobApplication.ts
│   ├── repositories/       # Custom repositories
│   │   ├── UserRepository.ts
│   │   └── JobRepository.ts
│   ├── migrations/         # Database migrations
│   │   └── 1234567890-CreateUsersTable.ts
│   ├── seeds/              # Database seeders
│   │   └── createDefaultAdmin.ts
│   ├── config.ts           # Database configuration
│   └── init.ts             # Database initialization
├── validations/            # Zod schemas for validation
│   ├── user.ts             # User-related schemas
│   ├── auth.ts             # Auth schemas
│   └── common.ts           # Common/shared schemas
├── utils/                  # Utility functions
│   ├── date.ts             # Date utilities
│   ├── string.ts           # String utilities
│   ├── format.ts           # Formatting utilities
│   └── errors.ts           # Error utilities
├── hooks/                  # Custom React hooks
│   ├── useAuth.ts
│   ├── useUser.ts
│   └── useDebounce.ts
├── constants/              # Application constants
│   ├── routes.ts           # Route constants
│   ├── api.ts              # API constants
│   └── config.ts           # App configuration
├── services/               # Business logic services
│   ├── userService.ts
│   └── emailService.ts
├── api/                    # API client utilities
│   ├── client.ts           # Base API client
│   └── endpoints.ts        # API endpoint definitions
└── auth.ts                 # Authentication configuration (NextAuth)
```

### Conventions

#### Database (`lib/db/`)

**Entities**: TypeORM entity definitions

- One file per entity
- PascalCase file names: `User.ts`, `JobApplication.ts`
- File name matches class name

**Repositories**: Custom database queries

- Optional - use when you need complex queries
- Extends TypeORM repository

**Migrations**: Database schema changes

- Timestamp-based naming
- Never modify existing migrations

**Seeds**: Test data or default data

- For development and testing
- Idempotent (can run multiple times)

#### Validations (`lib/validations/`)

**Use Zod** for all validation schemas:

```typescript
// lib/validations/user.ts
import { z } from 'zod';

export const createUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(['ADMIN', 'USER']),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
```

#### Utilities (`lib/utils/`)

**Pure functions** organized by domain:

```typescript
// lib/utils/date.ts
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US');
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}
```

#### Hooks (`lib/hooks/`)

**Custom React hooks**:

- Must start with `use` prefix
- Can use other hooks
- Return reusable logic

```typescript
// lib/hooks/useAuth.ts
export function useAuth() {
  const session = useSession();
  const isAuthenticated = !!session.data;
  const user = session.data?.user;

  return { isAuthenticated, user, session };
}
```

---

## Types (`/src/types`)

Global TypeScript type definitions.

### Structure

```
types/
├── index.ts                # Exported types
├── user.ts                 # User-related types
├── api.ts                  # API response types
├── next-auth.d.ts          # NextAuth type extensions
└── global.d.ts             # Global type augmentations
```

### Conventions

**Domain-specific types**:

```typescript
// types/user.ts
export interface User {
  id: number;
  email: string;
  role: UserRole;
}

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}
```

**API types**:

```typescript
// types/api.ts
export interface ApiResponse<T> {
  data: T;
  error?: string;
  meta?: {
    page: number;
    total: number;
  };
}
```

---

## Public Assets

Static files served as-is.

```
public/
├── images/
│   ├── logo.svg
│   └── favicon.ico
├── fonts/
│   └── CustomFont.woff2
└── robots.txt
```

### Conventions

- Access via `/images/logo.svg` (no `/public` in URL)
- Optimize images before adding
- Use next/image for images in components
- Keep public folder minimal

---

## Configuration Files

### Root Level

```
.eslintrc.js          # ESLint rules
.prettierrc           # Prettier formatting
.editorconfig         # Editor settings
.gitignore            # Git ignore rules
.env.local            # Local environment variables (gitignored)
.env.example          # Example environment variables
next.config.js        # Next.js configuration
tsconfig.json         # TypeScript configuration
package.json          # Dependencies and scripts
```

---

## Path Aliases

Configure in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@/components/*": ["./src/components/*"],
      "@/lib/*": ["./src/lib/*"],
      "@/app/*": ["./src/app/*"]
    }
  }
}
```

### Usage

```typescript
// ✅ Good - Use path aliases
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils/date';
import { User } from '@/types/user';

// ❌ Bad - Relative imports
import { Button } from '../../../components/ui/Button';
```

---

## File Naming Summary

| Type             | Naming Convention        | Example                  |
| ---------------- | ------------------------ | ------------------------ |
| React Component  | PascalCase.tsx           | `UserCard.tsx`           |
| Page             | page.tsx                 | `app/users/page.tsx`     |
| Layout           | layout.tsx               | `app/layout.tsx`         |
| API Route        | route.ts                 | `app/api/users/route.ts` |
| Utility          | camelCase.ts             | `formatDate.ts`          |
| Hook             | use + camelCase.ts       | `useAuth.ts`             |
| Type Definitions | camelCase.ts             | `user.ts`, `api.ts`      |
| Entity           | PascalCase.ts            | `User.ts`                |
| Service          | camelCase.ts             | `userService.ts`         |
| Test             | _.test.tsx or _.spec.tsx | `UserCard.test.tsx`      |

---

## Best Practices

### ✅ Do

- Keep folder structure flat when possible
- Group related files together
- Use route groups for organization
- Follow Next.js conventions for `app/` directory
- Use path aliases (`@/`) for imports
- Separate business logic from UI components

### ❌ Don't

- Create deeply nested folder structures (max 3-4 levels)
- Mix file naming conventions
- Put business logic in components
- Create barrel files (`index.ts`) for components
- Use relative imports (`../../../`)

---

**Last Updated**: 2025-11-05
