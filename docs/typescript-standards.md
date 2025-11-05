# TypeScript Standards

> **Version**: TypeScript 5+
> **Mode**: Strict

This document defines TypeScript usage standards, type patterns, and best practices for this project.

## Table of Contents

- [Configuration](#configuration)
- [Type Annotations](#type-annotations)
- [Interfaces vs Types](#interfaces-vs-types)
- [Generics](#generics)
- [Type Guards](#type-guards)
- [Utility Types](#utility-types)
- [Advanced Patterns](#advanced-patterns)
- [Common Pitfalls](#common-pitfalls)

---

## Configuration

Our `tsconfig.json` uses **strict mode** with additional checks:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true
  }
}
```

---

## Type Annotations

### Variables

```typescript
// ✅ Good - Explicit when necessary
const userId: number = 123;
const user: User | null = null;
const items: string[] = [];

// ✅ Good - Type inference works
const name = 'John';  // Inferred as string
const count = 0;      // Inferred as number
const active = true;  // Inferred as boolean

// ❌ Bad - Unnecessary annotation
const message: string = 'Hello';  // Type is obvious
```

### Functions

**Always annotate** return types for exported functions:

```typescript
// ✅ Good
export function getUser(id: number): User | null {
  return users.find(u => u.id === id) ?? null;
}

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch('/api/users');
  return response.json();
}

// ⚠️ Acceptable for internal/small functions
function add(a: number, b: number) {
  return a + b;  // Return type inferred
}
```

### Arrow Functions

```typescript
// ✅ Good
const getFullName = (user: User): string => {
  return `${user.firstName} ${user.lastName}`;
};

// ✅ Good - Inline
const handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
  console.log(event.currentTarget);
};
```

---

## Interfaces vs Types

### When to Use Interfaces

**Prefer interfaces** for object shapes:

```typescript
// ✅ Preferred - Interfaces for objects
interface User {
  id: number;
  email: string;
  name: string;
}

interface UserRepository {
  findById(id: number): Promise<User | null>;
  save(user: User): Promise<User>;
}
```

**Benefits**:
- Better error messages
- Can be extended
- Declaration merging

### When to Use Types

**Use types** for unions, intersections, and primitives:

```typescript
// ✅ Good - Types for unions
type Status = 'pending' | 'active' | 'completed';
type ID = string | number;

// ✅ Good - Types for intersections
type UserWithRoles = User & { roles: Role[] };

// ✅ Good - Complex types
type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };
```

### Extension

```typescript
// ✅ Interfaces - extends
interface Animal {
  name: string;
}

interface Dog extends Animal {
  breed: string;
}

// ✅ Types - intersection
type Animal = {
  name: string;
};

type Dog = Animal & {
  breed: string;
};
```

---

## Generics

### Generic Functions

```typescript
function identity<T>(value: T): T {
  return value;
}

function firstElement<T>(array: T[]): T | undefined {
  return array[0];
}

// Usage
const num = identity<number>(123);  // Explicit
const str = identity('hello');      // Inferred
```

### Generic Interfaces

```typescript
interface ApiResponse<T> {
  data: T;
  error?: string;
  meta?: {
    page: number;
    total: number;
  };
}

// Usage
const userResponse: ApiResponse<User> = {
  data: user,
  meta: { page: 1, total: 100 },
};
```

### Constraints

```typescript
interface HasId {
  id: number;
}

function findById<T extends HasId>(items: T[], id: number): T | undefined {
  return items.find(item => item.id === id);
}
```

---

## Type Guards

### typeof Guards

```typescript
function processValue(value: string | number) {
  if (typeof value === 'string') {
    // value is string here
    return value.toUpperCase();
  } else {
    // value is number here
    return value.toFixed(2);
  }
}
```

### instanceof Guards

```typescript
if (error instanceof ApiError) {
  return NextResponse.json(
    { error: error.message },
    { status: error.statusCode }
  );
}
```

### Custom Type Guards

```typescript
interface User {
  id: number;
  email: string;
}

function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'email' in value
  );
}

// Usage
const data: unknown = await response.json();
if (isUser(data)) {
  // data is User here
  console.log(data.email);
}
```

---

## Utility Types

### Partial

```typescript
interface User {
  id: number;
  email: string;
  name: string;
}

// Make all properties optional
type PartialUser = Partial<User>;

// Usage in update functions
function updateUser(id: number, updates: Partial<User>) {
  // ...
}
```

### Pick

```typescript
// Select specific properties
type UserPreview = Pick<User, 'id' | 'name'>;
```

### Omit

```typescript
// Exclude specific properties
type UserWithoutPassword = Omit<User, 'password'>;
```

### Required

```typescript
// Make all properties required
type RequiredUser = Required<Partial<User>>;
```

### Record

```typescript
// Object with specific key/value types
type UserMap = Record<number, User>;  // { [id: number]: User }
type StatusMap = Record<Status, string>;
```

### ReturnType

```typescript
function createUser() {
  return {
    id: 1,
    email: 'test@example.com',
  };
}

type User = ReturnType<typeof createUser>;  // Extract return type
```

---

## Advanced Patterns

### Discriminated Unions

```typescript
type Success<T> = {
  success: true;
  data: T;
};

type Failure = {
  success: false;
  error: string;
};

type Result<T> = Success<T> | Failure;

function handleResult<T>(result: Result<T>) {
  if (result.success) {
    // result.data is available
    console.log(result.data);
  } else {
    // result.error is available
    console.error(result.error);
  }
}
```

### Mapped Types

```typescript
type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
```

### Conditional Types

```typescript
type IsString<T> = T extends string ? true : false;

type ArrayElement<T> = T extends Array<infer U> ? U : never;

// Usage
type Str = ArrayElement<string[]>;  // string
type Num = ArrayElement<number[]>;  // number
```

---

## Common Pitfalls

### ❌ Using `any`

```typescript
// ❌ Bad
function processData(data: any) {
  return data.value;  // No type safety
}

// ✅ Good
function processData(data: unknown) {
  if (typeof data === 'object' && data !== null && 'value' in data) {
    return data.value;
  }
  throw new Error('Invalid data');
}
```

### ❌ Type Assertions Without Validation

```typescript
// ❌ Bad - Unsafe
const user = data as User;

// ✅ Good - Use type guard
if (isUser(data)) {
  const user = data;  // Type narrowed safely
}
```

### ❌ Optional vs Undefined

```typescript
// ❌ Inconsistent
interface User {
  email: string | undefined;  // Always present, might be undefined
}

// ✅ Better
interface User {
  email?: string;  // Might not be present
}
```

### ❌ Non-null Assertions

```typescript
// ⚠️ Avoid - Can cause runtime errors
const user = users.find(u => u.id === id)!;

// ✅ Better - Handle null case
const user = users.find(u => u.id === id);
if (!user) {
  throw new NotFoundError('User');
}
```

---

## Best Practices

### ✅ Do

1. **Enable strict mode** in tsconfig.json
2. **Annotate function return types** (especially exported functions)
3. **Use interfaces** for object shapes
4. **Use type guards** instead of type assertions
5. **Prefer `unknown`** over `any` for truly unknown types
6. **Use `const` assertions** for literal types:
   ```typescript
   const colors = ['red', 'blue'] as const;  // readonly ['red', 'blue']
   ```
7. **Export types** alongside values:
   ```typescript
   export interface User { /* ... */ }
   export type { User };  // Explicit type export
   ```

### ❌ Don't

1. **Don't use `any`** (use `unknown` instead)
2. **Don't ignore TypeScript errors** with `@ts-ignore`
3. **Don't use non-null assertions** (`!`) without careful consideration
4. **Don't over-use type assertions** (`as`)
5. **Don't create overly complex types** that are hard to understand

---

**Last Updated**: 2025-11-05
