# Project Documentation

Welcome to the **Job Management** project documentation. This folder contains comprehensive guidelines and standards for developing features in this project.

## 📚 Documentation Index

### Core Standards

1. **[Naming Conventions](./naming-conventions.md)**
   - Variable, function, and class naming rules
   - File and folder naming standards
   - Database table and column conventions
   - Quick reference table

2. **[Folder Structure](./folder-structure.md)**
   - Project organization
   - Next.js App Router structure
   - Component organization
   - Library structure (lib/)
   - Path aliases

3. **[TypeScript Standards](./typescript-standards.md)**
   - Type annotations
   - Interfaces vs Types
   - Generics and type guards
   - Utility types
   - Common pitfalls

### Development Guidelines

4. **[Component Patterns](./component-patterns.md)**
   - React component structure
   - Server vs Client components
   - Props patterns
   - State management
   - Custom hooks
   - Performance optimization

5. **[API Guidelines](./api-guidelines.md)**
   - Route structure
   - HTTP methods
   - Request validation with Zod
   - Response format
   - Error handling
   - Authentication & authorization

6. **[Database Standards](./database-standards.md)**
   - Table and column naming
   - Entity design with TypeORM
   - Relationships
   - Migrations
   - Indexes
   - Repository pattern

7. **[Styling Guide](./styling-guide.md)**
   - Material UI (MUI) usage
   - Theme configuration
   - Using the sx prop
   - Responsive design
   - Color and typography standards

### Workflow & Collaboration

8. **[Git Workflow](./git-workflow.md)**
   - Branch naming conventions
   - Commit message standards
   - Pull request process
   - Code review guidelines
   - Useful Git commands

9. **[Code Review Checklist](./code-review-checklist.md)**
   - Pre-review checklist
   - Code quality checks
   - Security considerations
   - Performance review
   - Approval criteria

---

## 🚀 Quick Start

### For New Developers

1. **Read Core Standards First**:
   - [Naming Conventions](./naming-conventions.md)
   - [Folder Structure](./folder-structure.md)
   - [TypeScript Standards](./typescript-standards.md)

2. **Review Development Guidelines**:
   - [Component Patterns](./component-patterns.md)
   - [API Guidelines](./api-guidelines.md)
   - [Styling Guide](./styling-guide.md)

3. **Understand Workflow**:
   - [Git Workflow](./git-workflow.md)
   - [Code Review Checklist](./code-review-checklist.md)

### Before Starting a Task

- [ ] Review relevant documentation sections
- [ ] Understand naming conventions for your task
- [ ] Check if similar patterns exist in the codebase
- [ ] Create a feature branch following naming conventions

### Before Creating a Pull Request

- [ ] Run `npm run check` to verify linting, formatting, and types
- [ ] Review [Code Review Checklist](./code-review-checklist.md)
- [ ] Update documentation if you changed any standards
- [ ] Write clear commit messages following conventions

---

## 🛠️ Development Commands

### Code Quality

```bash
# Check everything (lint, format, types)
npm run check

# Fix linting and formatting issues
npm run check:fix

# Individual commands
npm run lint              # Check for linting errors
npm run lint:fix          # Fix auto-fixable linting errors
npm run format            # Format code with Prettier
npm run format:check      # Check if code is formatted
npm run type-check        # Check TypeScript types
```

### Database Migrations

```bash
# Run migrations
npm run migration:run

# Revert last migration
npm run migration:revert

# Show migration status
npm run migration:show

# Generate migration from entity changes
npm run migration:generate -- -n MigrationName

# Create empty migration
npm run migration:create -- src/lib/db/migrations/MigrationName
```

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## 📁 Project Structure Overview

```
job-management/
├── src/
│   ├── app/                  # Next.js App Router (pages, layouts, API)
│   ├── components/           # React components
│   │   ├── ui/              # Base UI components
│   │   ├── forms/           # Form components
│   │   ├── features/        # Feature-specific components
│   │   └── providers/       # Context providers
│   ├── lib/                 # Business logic & utilities
│   │   ├── db/              # Database (entities, migrations, repositories)
│   │   ├── validations/     # Zod schemas
│   │   ├── utils/           # Utility functions
│   │   ├── hooks/           # Custom React hooks
│   │   └── constants/       # App constants
│   ├── types/               # TypeScript type definitions
│   └── theme/               # MUI theme configuration
├── docs/                    # Project documentation (you are here)
├── public/                  # Static assets
└── [config files]           # ESLint, Prettier, TypeScript, etc.
```

---

## 🎯 Key Principles

### 1. Consistency

- Follow established patterns in the codebase
- Use naming conventions consistently
- Maintain consistent code style

### 2. Type Safety

- TypeScript strict mode enabled
- No `any` types (use `unknown` if necessary)
- Explicit return types on exported functions

### 3. Code Quality

- ESLint + Prettier for code quality and formatting
- Security plugins enabled
- Comprehensive error handling

### 4. Documentation

- Document complex logic with comments
- Update docs when changing standards
- Keep API documentation current

### 5. Testing (Coming Soon)

- Test new features
- Maintain test coverage
- Test edge cases

---

## 🔧 Configuration Files

### ESLint

- **File**: `eslint.config.mjs`
- **Plugins**: TypeScript ESLint, Security, SonarJS, Prettier
- **Rules**: Airbnb-inspired strict rules with naming conventions

### Prettier

- **File**: `.prettierrc`
- **Settings**: Single quotes, 2-space indent, trailing commas
- **Import Sorting**: Automatic with @trivago plugin

### TypeScript

- **File**: `tsconfig.json`
- **Mode**: Strict with additional checks
- **Path Aliases**: `@/*` → `./src/*`

### EditorConfig

- **File**: `.editorconfig`
- **Purpose**: Consistent editor settings across team

---

## 📖 Additional Resources

### Official Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Material UI](https://mui.com/material-ui/)
- [TypeORM Documentation](https://typeorm.io/)
- [Zod Documentation](https://zod.dev/)

### Internal Resources

- Project README: `../README.md`
- Environment Variables: `../.env.example`

---

## 🤝 Contributing

When contributing to this project:

1. **Follow all documentation standards**
2. **Run code quality checks** before committing
3. **Write clear commit messages** following conventions
4. **Update documentation** if you change standards
5. **Request reviews** from team members
6. **Address feedback** constructively

---

## 📝 Documentation Updates

This documentation is a living document. When you notice:

- **Outdated information**: Update it
- **Missing patterns**: Document them
- **Better practices**: Propose changes
- **Unclear sections**: Clarify them

**Last Updated**: 2025-11-05

---

## 💡 Tips for Success

### Do

- ✅ Read the relevant docs before starting work
- ✅ Follow naming conventions strictly
- ✅ Use TypeScript types properly
- ✅ Write clear, self-documenting code
- ✅ Handle errors gracefully
- ✅ Test your changes thoroughly
- ✅ Keep PRs focused and reasonably sized

### Don't

- ❌ Skip code quality checks
- ❌ Use `any` types
- ❌ Hardcode values
- ❌ Commit secrets or sensitive data
- ❌ Push directly to main
- ❌ Ignore TypeScript errors
- ❌ Mix unrelated changes in one PR

---

## 🆘 Getting Help

If you have questions:

1. **Check this documentation** - Most answers are here
2. **Search the codebase** - Look for similar patterns
3. **Ask the team** - Don't hesitate to reach out
4. **Create an issue** - For bugs or improvements

---

**Happy Coding! 🚀**
