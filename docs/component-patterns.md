# Component Patterns

> **Framework**: Next.js 16 + React 19 + Material UI 7

This document outlines React component patterns, best practices, and standards for building consistent, maintainable UI components.

## Table of Contents

- [Component Structure](#component-structure)
- [Server vs Client Components](#server-vs-client-components)
- [Props Patterns](#props-patterns)
- [State Management](#state-management)
- [Side Effects](#side-effects)
- [Custom Hooks](#custom-hooks)
- [Error Handling](#error-handling)
- [Performance](#performance)
- [Testing](#testing)

---

## Component Structure

### File Organization

**One component per file**:

```typescript
// ✅ Good - UserCard.tsx
'use client';

import type { FC } from 'react';
import { Card, CardContent, Typography } from '@mui/material';

interface UserCardProps {
  user: User;
  onDelete?: (id: number) => void;
}

export const UserCard: FC<UserCardProps> = ({ user, onDelete }) => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">{user.name}</Typography>
      </CardContent>
    </Card>
  );
};
```

### Component Anatomy

```typescript
// 1. Imports
import { useState, useEffect } from 'react';
import type { FC } from 'react';
import { Box, Button } from '@mui/material';
import type { User } from '@/types/user';

// 2. Types/Interfaces
interface UserFormProps {
  user?: User;
  onSubmit: (data: UserFormData) => Promise<void>;
}

// 3. Component
export const UserForm: FC<UserFormProps> = ({ user, onSubmit }) => {
  // 3a. Hooks
  const [isLoading, setIsLoading] = useState(false);

  // 3b. Handlers
  const handleSubmit = async () => {
    setIsLoading(true);
    await onSubmit(data);
    setIsLoading(false);
  };

  // 3c. Effects
  useEffect(() => {
    // initialization
  }, []);

  // 3d. Render
  return <form>{/* ... */}</form>;
};

// 4. Exports (if named export)
export default UserForm;
```

---

## Server vs Client Components

### Server Components (Default)

**Use for**:
- Data fetching
- Accessing backend resources
- Keeping sensitive information on server
- Reducing client JavaScript bundle

```typescript
// app/users/page.tsx (Server Component by default)
import { getUsers } from '@/lib/db/repositories/UserRepository';

export default async function UsersPage() {
  const users = await getUsers(); // Direct database access

  return (
    <div>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
```

### Client Components

**Use for**:
- Interactivity (onClick, onChange, etc.)
- State management (useState, useReducer)
- Effects (useEffect)
- Browser-only APIs (localStorage, window)
- Custom hooks

```typescript
// components/UserForm.tsx
'use client';

import { useState } from 'react';
import { Button } from '@mui/material';

export function UserForm() {
  const [name, setName] = useState('');  // Requires 'use client'

  return (
    <form>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <Button onClick={handleSubmit}>Submit</Button>
    </form>
  );
}
```

### Mixing Server and Client

```typescript
// app/dashboard/page.tsx (Server Component)
import { UserForm } from '@/components/UserForm';  // Client Component
import { getUserStats } from '@/lib/services/userService';

export default async function DashboardPage() {
  const stats = await getUserStats();  // Server-side data fetching

  return (
    <div>
      <h1>Dashboard</h1>
      <div>Stats: {stats.totalUsers}</div>
      <UserForm />  {/* Client component nested in server component */}
    </div>
  );
}
```

---

## Props Patterns

### Props Interface

**Always define** explicit props interfaces:

```typescript
// ✅ Good
interface UserCardProps {
  user: User;
  onEdit?: () => void;
  onDelete?: () => void;
  showActions?: boolean;
}

export function UserCard({ user, onEdit, onDelete, showActions = true }: UserCardProps) {}

// ❌ Bad
export function UserCard(props: any) {}  // No types
export function UserCard({ user, onEdit, onDelete }) {}  // Implicit any
```

### Optional vs Required Props

```typescript
interface ComponentProps {
  // Required
  id: number;
  name: string;

  // Optional with undefined
  description?: string;

  // Optional with default value
  isActive?: boolean;  // Default in destructuring

  // Callback (always optional unless truly required)
  onClick?: () => void;
  onSubmit?: (data: FormData) => Promise<void>;
}

export function Component({
  id,
  name,
  description,
  isActive = true,  // Default value
  onClick
}: ComponentProps) {}
```

### Children Props

```typescript
import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

export function Layout({ children, title }: LayoutProps) {
  return (
    <div>
      {title && <h1>{title}</h1>}
      {children}
    </div>
  );
}
```

### Generic Props

```typescript
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => ReactNode;
  keyExtractor: (item: T) => string | number;
}

export function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <ul>
      {items.map((item) => (
        <li key={keyExtractor(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

// Usage
<List<User>
  items={users}
  renderItem={(user) => <UserCard user={user} />}
  keyExtractor={(user) => user.id}
/>
```

---

## State Management

### Local State

```typescript
const [count, setCount] = useState(0);
const [user, setUser] = useState<User | null>(null);
const [isLoading, setIsLoading] = useState(false);
```

### Derived State

**Don't store what you can calculate**:

```typescript
// ❌ Bad
const [users, setUsers] = useState<User[]>([]);
const [activeUsers, setActiveUsers] = useState<User[]>([]);

// ✅ Good
const [users, setUsers] = useState<User[]>([]);
const activeUsers = users.filter(u => u.isActive);  // Derived
```

### Complex State

```typescript
import { useReducer } from 'react';

interface State {
  users: User[];
  isLoading: boolean;
  error: string | null;
}

type Action =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: User[] }
  | { type: 'FETCH_ERROR'; payload: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, isLoading: true, error: null };
    case 'FETCH_SUCCESS':
      return { ...state, isLoading: false, users: action.payload };
    case 'FETCH_ERROR':
      return { ...state, isLoading: false, error: action.payload };
    default:
      return state;
  }
}

export function UserList() {
  const [state, dispatch] = useReducer(reducer, {
    users: [],
    isLoading: false,
    error: null,
  });

  // ...
}
```

---

## Side Effects

### useEffect Best Practices

```typescript
// ✅ Good - Fetch on mount
useEffect(() => {
  const fetchData = async () => {
    const data = await fetchUsers();
    setUsers(data);
  };
  fetchData();
}, []); // Empty deps - runs once

// ✅ Good - Respond to prop changes
useEffect(() => {
  if (userId) {
    fetchUser(userId);
  }
}, [userId]); // Runs when userId changes

// ✅ Good - Cleanup
useEffect(() => {
  const interval = setInterval(() => {
    refetchData();
  }, 5000);

  return () => clearInterval(interval); // Cleanup
}, []);
```

### Avoid Effect Waterfalls

```typescript
// ❌ Bad - Effect waterfall
useEffect(() => {
  fetchUser(userId).then(user => setUser(user));
}, [userId]);

useEffect(() => {
  if (user) {
    fetchPosts(user.id).then(posts => setPosts(posts));
  }
}, [user]);

// ✅ Good - Fetch together
useEffect(() => {
  const fetchData = async () => {
    const [user, posts] = await Promise.all([
      fetchUser(userId),
      fetchPosts(userId),
    ]);
    setUser(user);
    setPosts(posts);
  };
  fetchData();
}, [userId]);
```

---

## Custom Hooks

### Hook Naming

**Always start with** `use`:

```typescript
// ✅ Good
function useAuth() {}
function useDebounce() {}
function useLocalStorage() {}

// ❌ Bad
function getAuth() {}
function auth() {}
```

### Example Custom Hook

```typescript
// lib/hooks/useAuth.ts
import { useSession } from 'next-auth/react';

export function useAuth() {
  const session = useSession();

  const isAuthenticated = session.status === 'authenticated';
  const isLoading = session.status === 'loading';
  const user = session.data?.user;

  return {
    user,
    isAuthenticated,
    isLoading,
    session,
  };
}

// Usage
function Dashboard() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <div>Please sign in</div>;
  }

  return <div>Welcome {user.name}</div>;
}
```

---

## Error Handling

### Error Boundaries

```typescript
// components/shared/ErrorBoundary.tsx
'use client';

import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <div>Something went wrong</div>;
    }
    return this.props.children;
  }
}
```

---

## Performance

### React.memo

```typescript
import { memo } from 'react';

// ✅ Use memo for expensive pure components
export const UserCard = memo(function UserCard({ user }: UserCardProps) {
  return <Card>{/* ... */}</Card>;
});
```

### useCallback

```typescript
const handleDelete = useCallback(async (id: number) => {
  await deleteUser(id);
  refetchUsers();
}, [refetchUsers]);  // Only recreate if refetchUsers changes
```

### useMemo

```typescript
const sortedUsers = useMemo(() => {
  return users.sort((a, b) => a.name.localeCompare(b.name));
}, [users]);
```

---

**Last Updated**: 2025-11-05
