# Naming Conventions

> **Enforced by**: ESLint (`@typescript-eslint/naming-convention`), Prettier, TypeScript compiler

This document outlines the mandatory naming conventions for all code in this project. These conventions are enforced by our linting tools and should be followed strictly.

## Table of Contents

- [Variables](#variables)
- [Functions](#functions)
- [Classes & Constructors](#classes--constructors)
- [Interfaces & Types](#interfaces--types)
- [Enums](#enums)
- [Files & Folders](#files--folders)
- [Database](#database)
- [React Components](#react-components)
- [Constants](#constants)
- [Private Members](#private-members)

---

## Variables

### Standard Variables

**Format**: `camelCase`

```typescript
// ✅ Good
const userData = { name: 'John' };
const userId = 123;
let isActive = true;
let itemCount = 0;

// ❌ Bad
const UserData = { name: 'John' }; // PascalCase
const user_data = { name: 'John' }; // snake_case
const USERDATA = { name: 'John' }; // SCREAMING_SNAKE_CASE
```

### Boolean Variables

**Format**: `camelCase` with `is`, `has`, `should`, or `can` prefix

```typescript
// ✅ Good
const isLoading = false;
const hasPermission = true;
const shouldRedirect = false;
const canEdit = true;
const wasDeleted = false;

// ❌ Bad
const loading = false; // Missing prefix
const permission = true;
const active = false;
```

### Array Variables

**Format**: `camelCase` with plural nouns

```typescript
// ✅ Good
const users = [];
const todoItems = [];
const errorMessages = [];

// ❌ Bad
const userList = []; // Avoid "List" suffix
const userArray = []; // Avoid "Array" suffix
const user = []; // Should be plural
```

---

## Functions

### Regular Functions

**Format**: `camelCase` with verb prefix

```typescript
// ✅ Good
function fetchUser() {}
function getUserById() {}
function validateEmail() {}
function calculateTotal() {}
async function saveUserData() {}

// ❌ Bad
function User() {} // PascalCase (unless React component)
function get_user() {} // snake_case
function user() {} // Missing verb
```

### Common Verb Prefixes

- `get` - Retrieve data
- `set` - Set a value
- `fetch` - Retrieve data asynchronously (usually from API)
- `create` - Create new entity
- `update` - Update existing entity
- `delete` / `remove` - Delete entity
- `handle` - Event handler
- `validate` - Validation function
- `calculate` - Computation
- `format` - Formatting
- `parse` - Parsing
- `transform` - Data transformation
- `is` / `has` / `should` / `can` - Boolean checks

### Event Handlers

**Format**: `handle` prefix + event name

```typescript
// ✅ Good
const handleClick = () => {};
const handleSubmit = async () => {};
const handleChange = (event) => {};
const handleDelete = async (id) => {};
const handleModalClose = () => {};

// ❌ Bad
const onClick = () => {}; // Missing "handle" prefix
const clickHandler = () => {}; // "Handler" suffix instead of prefix
const click = () => {}; // No prefix
```

### Async Functions

**Format**: Always use `async` keyword explicitly

```typescript
// ✅ Good
async function fetchUsers() {
  return await api.get('/users');
}

const saveData = async () => {
  await db.save(data);
};

// ❌ Bad
function fetchUsers() {
  // Don't return raw promises without async
  return api.get('/users');
}
```

---

## Classes & Constructors

**Format**: `PascalCase`

```typescript
// ✅ Good
class UserService {}
class DatabaseConnection {}
class ApiClient {}

// ❌ Bad
class userService {} // camelCase
class user_service {} // snake_case
class USERSERVICE {} // SCREAMING_SNAKE_CASE
```

---

## Interfaces & Types

**Format**: `PascalCase`

**NO `I` prefix for interfaces** (TypeScript best practice)

```typescript
// ✅ Good
interface User {
  id: number;
  name: string;
}

type ApiResponse<T> = {
  data: T;
  error?: string;
};

interface UserRepository {
  findById(id: number): Promise<User>;
}

// ❌ Bad
interface IUser {} // Don't use "I" prefix
interface user {} // camelCase
type apiResponse = {}; // camelCase
```

### Type Aliases vs Interfaces

**Prefer interfaces** for object shapes:

```typescript
// ✅ Preferred
interface User {
  id: number;
  name: string;
}

// ✅ Use types for unions, intersections, and primitives
type Status = 'pending' | 'active' | 'completed';
type ID = string | number;
```

---

## Enums

### Enum Names

**Format**: `PascalCase`

### Enum Values

**Format**: `SCREAMING_SNAKE_CASE`

```typescript
// ✅ Good
enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest',
}

enum HttpStatus {
  OK = 200,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500,
}

// ❌ Bad
enum userRole {} // camelCase name
enum UserRole {
  admin = 'admin', // lowercase values
  User = 'user', // PascalCase values
}
```

**Prefer string enums** over numeric enums for better debugging.

---

## Files & Folders

### React Components

**Format**: `PascalCase.tsx`

```bash
# ✅ Good
UserCard.tsx
DashboardLayout.tsx
ApiErrorBoundary.tsx

# ❌ Bad
userCard.tsx
user-card.tsx
user_card.tsx
```

### Utilities, Hooks, Services

**Format**: `camelCase.ts`

```bash
# ✅ Good
formatDate.ts
useAuth.ts
userService.ts
apiClient.ts

# ❌ Bad
FormatDate.ts
UseAuth.ts
user-service.ts
```

### Page Routes (Next.js App Router)

**Format**: Lowercase with dashes for multi-word routes

```bash
# ✅ Good
app/dashboard/page.tsx
app/user-settings/page.tsx
app/api/users/route.ts

# ❌ Bad
app/Dashboard/page.tsx
app/user_settings/page.tsx
app/userSettings/page.tsx
```

### Test Files

**Format**: Match source file name + `.test` or `.spec`

```bash
# ✅ Good
UserCard.test.tsx          # Tests for UserCard.tsx
userService.spec.ts        # Tests for userService.ts

# ❌ Bad
UserCardTest.tsx
test-user-card.tsx
```

### Folder Names

**Format**: `lowercase-with-dashes` or `camelCase` for feature folders

```bash
# ✅ Good
components/
components/ui/
components/forms/
lib/db/
lib/validations/
app/user-settings/

# ❌ Bad
Components/          # PascalCase
components/UI/       # PascalCase in subfolder
lib/DB/
app/UserSettings/
```

---

## Database

### Table Names

**Format**: `lowercase_plural` (snake_case)

```sql
-- ✅ Good
users
job_applications
user_settings

-- ❌ Bad
Users              -- PascalCase
User               -- Singular
user-applications  -- kebab-case
```

### Column Names

**Format**: `snake_case`

```sql
-- ✅ Good
user_id
first_name
created_at
is_active

-- ❌ Bad
userId        -- camelCase
FirstName     -- PascalCase
createdAt     -- camelCase
```

### Foreign Keys

**Format**: `{table}_id`

```sql
-- ✅ Good
user_id
company_id
job_application_id

-- ❌ Bad
userId
id_user
user_fk
```

### TypeORM Entities

**Entity Class**: `PascalCase` (singular)

**Entity Properties**: `camelCase` (TypeORM auto-converts to snake_case)

```typescript
// ✅ Good
@Entity('users')  // Table name in snake_case plural
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'first_name' })  // Explicit column name
  firstName!: string;

  @Column()
  email!: string;  // Auto-converts to "email" column

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}

// ❌ Bad
@Entity('User')  // Should be lowercase plural
export class user {}  // Should be PascalCase

@Column()
first_name!: string;  // Should be camelCase in entity
```

---

## React Components

### Component Names

**Format**: `PascalCase` (match file name)

```typescript
// ✅ Good - UserCard.tsx
export default function UserCard() {}

// ✅ Good - Named export
export function UserCard() {}

// ❌ Bad
export default function userCard() {}  // camelCase
```

### Props Interfaces

**Format**: `{ComponentName}Props`

```typescript
// ✅ Good
interface UserCardProps {
  userId: number;
  onDelete?: () => void;
}

export function UserCard({ userId, onDelete }: UserCardProps) {}

// ❌ Bad
interface IUserCardProps {} // Don't use "I" prefix
interface Props {} // Too generic
interface UserCardProperties {}
```

### Component File Structure

```typescript
// ✅ Good order
import statements
type/interface definitions
component definition
export statement
```

---

## Constants

### Application Constants

**Format**: `SCREAMING_SNAKE_CASE`

```typescript
// ✅ Good
const MAX_RETRY_ATTEMPTS = 3;
const API_BASE_URL = 'https://api.example.com';
const DEFAULT_PAGE_SIZE = 20;
const SESSION_TIMEOUT_MS = 3600000;

// ❌ Bad
const maxRetryAttempts = 3; // camelCase
const Max_Retry_Attempts = 3; // Mixed case
```

### Magic Numbers/Strings

**Always use named constants** instead of magic values:

```typescript
// ✅ Good
const HTTP_STATUS_OK = 200;
const HTTP_STATUS_NOT_FOUND = 404;

if (response.status === HTTP_STATUS_OK) {
}

// ❌ Bad
if (response.status === 200) {
} // Magic number
```

---

## Private Members

### Private Class Members

**Format**: `camelCase` with optional `_` prefix (allowed but not required)

```typescript
// ✅ Good
class UserService {
  private connection: Database;
  private _cache: Map<string, User>;  // Optional prefix

  private async validateUser() {}
}

// ❌ Bad
class UserService {
  private Connection: Database;  // PascalCase
  private __cache: Map;          // Double underscore
}
```

---

## Special Cases

### Acronyms

**In `camelCase`**: First letter lowercase, rest uppercase

**In `PascalCase`**: First letter uppercase, rest uppercase

```typescript
// ✅ Good
const apiUrl = '...';
const httpClient = {};
const userId = 123;
class APIClient {}
class HTTPError {}

// ❌ Bad
const aPIUrl = '...';
const APIURL = '...';
const ApiUrl = '...';
```

### Abbreviations

**Keep common abbreviations** (max, min, etc.):

```typescript
// ✅ Good
const maxCount = 100;
const minValue = 0;
const dbConnection = {};

// ❌ Bad
const maximumCount = 100; // Too verbose
const databaseConnection = {}; // db is acceptable
```

---

## Enforcement

These conventions are enforced by:

1. **ESLint** - `@typescript-eslint/naming-convention` rule
2. **Prettier** - Consistent formatting
3. **TypeScript** - Type checking
4. **Code Reviews** - Manual verification

Run linting before committing:

```bash
npm run lint
npm run format
```

---

## Quick Reference

| Type              | Convention                  | Example                      |
| ----------------- | --------------------------- | ---------------------------- |
| Variables         | camelCase                   | `userData`, `isActive`       |
| Constants         | SCREAMING_SNAKE_CASE        | `MAX_RETRIES`, `API_URL`     |
| Functions         | camelCase + verb            | `getUser()`, `handleClick()` |
| Classes           | PascalCase                  | `UserService`, `ApiClient`   |
| Interfaces        | PascalCase (no I prefix)    | `User`, `ApiResponse`        |
| Types             | PascalCase                  | `Status`, `UserRole`         |
| Enums             | PascalCase                  | `UserRole`                   |
| Enum Values       | SCREAMING_SNAKE_CASE        | `ADMIN`, `USER`              |
| Components        | PascalCase                  | `UserCard`, `Header`         |
| Component Files   | PascalCase.tsx              | `UserCard.tsx`               |
| Utility Files     | camelCase.ts                | `formatDate.ts`              |
| Folders           | lowercase-dash or camelCase | `user-settings/`, `lib/`     |
| Tables            | lowercase_plural            | `users`, `job_applications`  |
| Columns           | snake_case                  | `user_id`, `first_name`      |
| Entity Classes    | PascalCase (singular)       | `User`, `JobApplication`     |
| Entity Properties | camelCase                   | `firstName`, `createdAt`     |

---

**Last Updated**: 2025-11-05
