# API Guidelines

> **Framework**: Next.js 16 App Router API Routes

This document outlines standards for building RESTful API routes in Next.js, including routing, validation, error handling, and authentication.

## Table of Contents

- [Route Structure](#route-structure)
- [HTTP Methods](#http-methods)
- [Request Validation](#request-validation)
- [Response Format](#response-format)
- [Error Handling](#error-handling)
- [Authentication & Authorization](#authentication--authorization)
- [Best Practices](#best-practices)

---

## Route Structure

### File-Based Routing

```
app/api/
├── auth/
│   └── [...nextauth]/
│       └── route.ts        # POST /api/auth/signin, etc.
├── users/
│   ├── route.ts            # GET/POST /api/users
│   └── [id]/
│       └── route.ts        # GET/PUT/DELETE /api/users/:id
└── jobs/
    ├── route.ts            # GET/POST /api/jobs
    └── [id]/
        ├── route.ts        # GET/PUT/DELETE /api/jobs/:id
        └── applications/
            └── route.ts    # GET/POST /api/jobs/:id/applications
```

### Route Handlers

```typescript
// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server';

import { requireAuth } from '@/lib/auth/utils';

export async function GET(request: NextRequest) {
  try {
    await requireAuth();
    // Implementation
    return NextResponse.json({ data: users });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    const body = await request.json();
    // Validation & implementation
    return NextResponse.json({ data: user }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
```

---

## HTTP Methods

### Standard Methods

| Method   | Purpose                | Status Code (Success)    |
| -------- | ---------------------- | ------------------------ |
| `GET`    | Retrieve resource(s)   | 200 OK                   |
| `POST`   | Create new resource    | 201 Created              |
| `PUT`    | Update entire resource | 200 OK                   |
| `PATCH`  | Partial update         | 200 OK                   |
| `DELETE` | Delete resource        | 204 No Content or 200 OK |

### Implementation

```typescript
// GET - List resources
export async function GET() {
  const users = await UserRepository.find();
  return NextResponse.json({ data: users });
}

// POST - Create resource
export async function POST(request: NextRequest) {
  const body = await request.json();
  const validated = createUserSchema.parse(body);
  const user = await UserRepository.save(validated);
  return NextResponse.json({ data: user }, { status: 201 });
}

// PUT - Update resource
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  const body = await request.json();
  const validated = updateUserSchema.parse(body);
  const user = await UserRepository.update(params.id, validated);
  return NextResponse.json({ data: user });
}

// DELETE - Delete resource
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  await UserRepository.delete(params.id);
  return new NextResponse(null, { status: 204 });
}
```

---

## Request Validation

### Zod Schemas

**Always validate** request body, params, and query parameters:

```typescript
// lib/validations/user.ts
import { z } from 'zod';

export const createUserSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  role: z.enum(['ADMIN', 'USER']).default('USER'),
});

export const updateUserSchema = createUserSchema.partial();

export const userIdSchema = z.object({
  id: z.string().regex(/^\d+$/).transform(Number),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
```

### In Route Handlers

```typescript
import { createUserSchema } from '@/lib/validations/user';

export async function POST(request: NextRequest) {
  try {
    // 1. Parse request body
    const body = await request.json();

    // 2. Validate with Zod
    const validated = createUserSchema.parse(body);

    // 3. Process validated data
    const user = await UserRepository.save(validated);

    return NextResponse.json({ data: user }, { status: 201 });
  } catch (error) {
    // Handle Zod validation errors
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: error.errors,
        },
        { status: 400 },
      );
    }

    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
```

---

## Response Format

### Success Response

```typescript
// Single resource
{
  "data": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}

// Multiple resources
{
  "data": [
    { "id": 1, "name": "John" },
    { "id": 2, "name": "Jane" }
  ],
  "meta": {
    "page": 1,
    "perPage": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

### Error Response

```typescript
// Validation error
{
  "error": "Validation failed",
  "details": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}

// Generic error
{
  "error": "Resource not found"
}

// Server error
{
  "error": "Internal server error"
}
```

### Type-Safe Responses

```typescript
// types/api.ts
export interface ApiResponse<T> {
  data: T;
  meta?: {
    page: number;
    perPage: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiError {
  error: string;
  details?: Array<{
    field: string;
    message: string;
  }>;
}

// Usage
return NextResponse.json<ApiResponse<User>>({
  data: user,
});
```

---

## Error Handling

### HTTP Status Codes

| Code | Meaning               | When to Use                             |
| ---- | --------------------- | --------------------------------------- |
| 200  | OK                    | Successful GET, PUT, PATCH, DELETE      |
| 201  | Created               | Successful POST                         |
| 204  | No Content            | Successful DELETE (no body)             |
| 400  | Bad Request           | Validation errors, malformed request    |
| 401  | Unauthorized          | Not authenticated                       |
| 403  | Forbidden             | Authenticated but not authorized        |
| 404  | Not Found             | Resource doesn't exist                  |
| 409  | Conflict              | Duplicate resource (e.g., email exists) |
| 500  | Internal Server Error | Unexpected server errors                |

### Centralized Error Handling

```typescript
// lib/utils/errors.ts
export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public details?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export class NotFoundError extends ApiError {
  constructor(resource: string) {
    super(`${resource} not found`, 404);
  }
}

export class UnauthorizedError extends ApiError {
  constructor() {
    super('Unauthorized', 401);
  }
}

export class ForbiddenError extends ApiError {
  constructor() {
    super('Forbidden', 403);
  }
}

export class ValidationError extends ApiError {
  constructor(details: unknown) {
    super('Validation failed', 400, details);
  }
}
```

### Using Custom Errors

```typescript
import { z } from 'zod';

import { NotFoundError, ValidationError } from '@/lib/utils/errors';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await UserRepository.findOne({ where: { id: params.id } });

    if (!user) {
      throw new NotFoundError('User');
    }

    return NextResponse.json({ data: user });
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json(
        { error: error.message, details: error.details },
        { status: error.statusCode },
      );
    }

    console.error('Unexpected error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
```

---

## Authentication & Authorization

### Middleware Authentication

```typescript
// middleware.ts
import { getToken } from 'next-auth/jwt';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });

  if (!token && request.nextUrl.pathname.startsWith('/api/protected')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/api/protected/:path*',
};
```

### Route-Level Authentication

```typescript
// lib/auth/utils.ts
import { getServerSession } from 'next-auth';

import { authOptions } from '@/lib/auth';
import { ForbiddenError, UnauthorizedError } from '@/lib/utils/errors';

export async function requireAuth() {
  const session = await getServerSession(authOptions);
  if (!session) {
    throw new UnauthorizedError();
  }
  return session;
}

export async function requireAdmin() {
  const session = await requireAuth();
  if (session.user.role !== 'ADMIN') {
    throw new ForbiddenError();
  }
  return session;
}
```

### In Route Handlers

```typescript
export async function POST(request: NextRequest) {
  try {
    const session = await requireAdmin(); // Throws if not admin

    const body = await request.json();
    // ... implementation

    return NextResponse.json({ data: user }, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json({ error: error.message }, { status: error.statusCode });
    }
    // ...
  }
}
```

---

## Best Practices

### ✅ Do

1. **Always validate input** with Zod schemas
2. **Use proper HTTP status codes**
3. **Implement authentication/authorization** for protected routes
4. **Return consistent response formats**
5. **Handle errors gracefully** with try-catch
6. **Log errors** for debugging
7. **Use TypeScript types** for request/response
8. **Sanitize error messages** (don't expose internals)
9. **Use transactions** for multi-step operations
10. **Rate limit** sensitive endpoints (login, registration)

### ❌ Don't

1. **Don't expose stack traces** in production
2. **Don't return database errors** directly to clients
3. **Don't trust user input** - always validate
4. **Don't use GET for mutations** (use POST/PUT/DELETE)
5. **Don't hardcode secrets** - use environment variables
6. **Don't return unnecessary data** (e.g., passwords, tokens)
7. **Don't ignore error handling**

---

**Last Updated**: 2025-11-05
