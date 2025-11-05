# Code Review Checklist

This checklist should be used when reviewing pull requests to ensure code quality, consistency, and adherence to project standards.

## Table of Contents

- [Before Reviewing](#before-reviewing)
- [Code Quality](#code-quality)
- [Functionality](#functionality)
- [Security](#security)
- [Performance](#performance)
- [Testing](#testing)
- [Documentation](#documentation)
- [Style & Standards](#style--standards)
- [Approval Criteria](#approval-criteria)

---

## Before Reviewing

### Prepare

- [ ] Pull the branch locally and test it
- [ ] Read the PR description and understand the changes
- [ ] Check related issues/tickets
- [ ] Review the diff before testing

### Initial Checks

- [ ] PR title follows commit message conventions
- [ ] Description clearly explains what and why
- [ ] PR is reasonably sized (< 500 lines preferred)
- [ ] Branch is up to date with main
- [ ] CI/CD checks pass (lint, build)
- [ ] No merge conflicts

---

## Code Quality

### Readability

- [ ] Code is self-documenting and easy to understand
- [ ] Variable/function names are clear and descriptive
- [ ] No unnecessary comments (code should be self-explanatory)
- [ ] Complex logic has explanatory comments
- [ ] No dead/commented-out code
- [ ] Proper indentation and formatting

### Naming Conventions

- [ ] Variables use `camelCase`
- [ ] Functions use `camelCase` with verb prefix
- [ ] Components use `PascalCase`
- [ ] Constants use `SCREAMING_SNAKE_CASE`
- [ ] Files follow naming conventions (see [naming-conventions.md](./naming-conventions.md))
- [ ] Database tables/columns follow snake_case

### Structure

- [ ] Code follows folder structure standards
- [ ] Components are in correct directories
- [ ] No circular dependencies
- [ ] Separation of concerns (UI, logic, data)
- [ ] DRY principle followed (no code duplication)
- [ ] Functions are small and focused (single responsibility)

---

## Functionality

### Core Functionality

- [ ] Feature works as described
- [ ] Edge cases are handled
- [ ] Error states are handled gracefully
- [ ] User feedback is provided (loading, success, error)
- [ ] No breaking changes (or properly documented)

### Error Handling

- [ ] Try-catch blocks for async operations
- [ ] Meaningful error messages
- [ ] Errors are logged appropriately
- [ ] User-friendly error display
- [ ] No stack traces exposed to users

### API Routes

- [ ] Proper HTTP methods used (GET, POST, PUT, DELETE)
- [ ] Request validation with Zod schemas
- [ ] Authentication/authorization checks
- [ ] Proper HTTP status codes
- [ ] Consistent response format
- [ ] Error handling implemented

---

## Security

### Authentication & Authorization

- [ ] Protected routes require authentication
- [ ] Permission checks for sensitive operations
- [ ] User can only access their own data
- [ ] Admin-only routes properly guarded

### Input Validation

- [ ] All user input is validated
- [ ] SQL injection prevention (using ORM properly)
- [ ] XSS prevention (React escapes by default, but check)
- [ ] CSRF protection (NextAuth handles this)

### Data Protection

- [ ] No passwords in plain text
- [ ] No secrets in code (use environment variables)
- [ ] Sensitive data not logged
- [ ] No sensitive data in URLs/query params

### Common Vulnerabilities

- [ ] No `eval()` or similar dangerous functions
- [ ] No direct innerHTML usage (XSS risk)
- [ ] File uploads properly validated
- [ ] Rate limiting on sensitive endpoints

---

## Performance

### Optimization

- [ ] No unnecessary re-renders (React.memo, useMemo, useCallback)
- [ ] Database queries are optimized
- [ ] Only necessary data is fetched (no SELECT \*)
- [ ] Pagination implemented for large lists
- [ ] Images optimized (use next/image)
- [ ] No memory leaks (cleanup in useEffect)

### Database

- [ ] Proper indexes on queried columns
- [ ] No N+1 query problems
- [ ] Efficient queries (joins instead of multiple queries)
- [ ] Relations loaded only when needed

### Frontend

- [ ] Code splitting used where appropriate
- [ ] Large libraries imported efficiently
- [ ] No blocking operations on main thread
- [ ] Lazy loading for heavy components

---

## Testing

### Code Testing

- [ ] New features have tests (when testing is implemented)
- [ ] Edge cases are tested
- [ ] Tests are meaningful and not just for coverage
- [ ] Tests pass locally

### Manual Testing

- [ ] Feature tested in development environment
- [ ] Different scenarios tested
- [ ] Responsive design tested (mobile, tablet, desktop)
- [ ] Different browsers tested (if applicable)
- [ ] Accessibility tested (keyboard navigation, screen readers)

---

## Documentation

### Code Documentation

- [ ] Complex logic has explanatory comments
- [ ] JSDoc comments for public APIs/functions
- [ ] Type definitions are clear
- [ ] README updated if needed

### Project Documentation

- [ ] docs/ files updated if standards changed
- [ ] API endpoints documented (if new)
- [ ] Environment variables documented in .env.example
- [ ] Migration instructions (if database changes)

---

## Style & Standards

### TypeScript

- [ ] No `any` types (use `unknown` if necessary)
- [ ] Explicit return types on exported functions
- [ ] Proper interface/type definitions
- [ ] No type assertions without validation
- [ ] No `@ts-ignore` or `@ts-expect-error`

### React/Next.js

- [ ] Server vs Client components used appropriately
- [ ] `"use client"` directive only when needed
- [ ] Proper use of hooks (no violations of Rules of Hooks)
- [ ] Props interfaces defined for components
- [ ] Key prop for lists
- [ ] Event handlers named with `handle` prefix

### Styling (MUI)

- [ ] Uses MUI components (not raw HTML)
- [ ] Uses `sx` prop or styled components
- [ ] Uses theme values (colors, spacing, typography)
- [ ] Responsive design implemented
- [ ] Accessible (proper color contrast, ARIA labels)

### Database

- [ ] Migrations used (not synchronize: true)
- [ ] Entity/column naming follows conventions
- [ ] Relationships properly defined
- [ ] Indexes added where needed

### ESLint/Prettier

- [ ] No ESLint warnings or errors
- [ ] Code is properly formatted (Prettier)
- [ ] Import order follows standards

---

## Approval Criteria

### Must Pass ✅

1. ✅ All CI/CD checks pass
2. ✅ Code follows all naming conventions
3. ✅ No security vulnerabilities
4. ✅ Functionality works as expected
5. ✅ Error handling implemented
6. ✅ No breaking changes (or properly documented)

### Should Have ⚠️

1. ⚠️ Tests included (when testing is set up)
2. ⚠️ Documentation updated
3. ⚠️ Performance optimizations applied
4. ⚠️ Accessibility considered

### Nice to Have 💡

1. 💡 Code improvements beyond scope
2. 💡 Additional features
3. 💡 Refactoring opportunities identified

---

## Review Comments Template

### Request Changes

```markdown
**[Type]**: [File:Line]

[Explanation of issue]

**Suggestion**:
[Code example or explanation]

**Why**:
[Reason for change]
```

### Approve with Suggestions

```markdown
**Optional improvement**: [File:Line]

[Suggestion]

Not blocking approval, but worth considering.
```

### Approval

```markdown
✅ LGTM (Looks Good To Me)

Great work! Code is clean, well-structured, and follows all standards.

**Highlights**:

- Excellent error handling
- Clear component structure
- Proper TypeScript usage
```

---

## Review Priorities

Focus review effort on:

1. **Critical**: Security, breaking changes, data integrity
2. **High**: Core functionality, error handling, performance
3. **Medium**: Code quality, naming, structure
4. **Low**: Style preferences, minor optimizations

---

## Common Issues to Watch For

### TypeScript

- ❌ Using `any` instead of proper types
- ❌ Missing return type annotations
- ❌ Type assertions without validation
- ❌ Ignoring TypeScript errors with comments

### React

- ❌ Missing dependencies in useEffect
- ❌ Not cleaning up effects (intervals, subscriptions)
- ❌ Unnecessary re-renders
- ❌ Missing key props in lists

### API/Database

- ❌ No input validation
- ❌ Missing authentication checks
- ❌ Exposing sensitive data
- ❌ SQL injection vulnerabilities
- ❌ N+1 query problems

### General

- ❌ Hardcoded values instead of constants
- ❌ Console.log statements left in code
- ❌ Dead code not removed
- ❌ Mixing concerns (business logic in components)

---

## After Review

### For Reviewers

- [ ] Provide clear, constructive feedback
- [ ] Acknowledge good practices
- [ ] Offer to pair program for complex issues
- [ ] Follow up on requested changes

### For Authors

- [ ] Address all feedback
- [ ] Ask for clarification if needed
- [ ] Update PR with changes
- [ ] Mark conversations as resolved
- [ ] Thank reviewers for their time

---

**Last Updated**: 2025-11-05
