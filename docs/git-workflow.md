# Git Workflow

This document outlines the Git workflow, branch naming conventions, commit message standards, and pull request process.

## Table of Contents

- [Branch Naming](#branch-naming)
- [Commit Messages](#commit-messages)
- [Workflow](#workflow)
- [Pull Requests](#pull-requests)
- [Code Review](#code-review)
- [Best Practices](#best-practices)

---

## Branch Naming

### Main Branches

- `main` - Production-ready code
- `develop` - Development integration branch (optional)

### Feature Branches

**Format**: `{type}/{ticket-number}-{short-description}`

**Types**:
- `feature/` - New features
- `fix/` - Bug fixes
- `hotfix/` - Urgent production fixes
- `refactor/` - Code refactoring
- `docs/` - Documentation changes
- `test/` - Adding or updating tests
- `chore/` - Maintenance tasks

**Examples**:
```bash
feature/123-add-user-authentication
fix/456-resolve-login-error
hotfix/789-security-patch
refactor/update-api-error-handling
docs/add-api-documentation
test/add-user-service-tests
chore/upgrade-dependencies
```

### Creating Branches

```bash
# Create and switch to new branch from main
git checkout main
git pull origin main
git checkout -b feature/123-add-user-profile

# Or in one command
git checkout -b feature/123-add-user-profile origin/main
```

---

## Commit Messages

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation only
- `style` - Formatting, missing semicolons, etc. (no code change)
- `refactor` - Code change that neither fixes a bug nor adds a feature
- `perf` - Performance improvement
- `test` - Adding or updating tests
- `chore` - Maintenance, dependencies, build process

### Examples

**Simple commit**:
```bash
git commit -m "feat(auth): add user login functionality"
git commit -m "fix(api): resolve user creation error"
git commit -m "docs: update API documentation"
```

**Detailed commit**:
```bash
git commit -m "feat(auth): add user login functionality

Implement JWT-based authentication with NextAuth.js
- Add sign-in page
- Configure NextAuth providers
- Add session management
- Add protected route middleware

Closes #123"
```

### Commit Message Rules

1. **First line** (subject):
   - Max 72 characters
   - Lowercase (except proper nouns)
   - No period at the end
   - Imperative mood ("add" not "added" or "adds")

2. **Body** (optional):
   - Wrap at 72 characters
   - Explain *what* and *why*, not *how*
   - Blank line between subject and body

3. **Footer** (optional):
   - Reference issues: `Closes #123`, `Fixes #456`
   - Breaking changes: `BREAKING CHANGE: description`

---

## Workflow

### 1. Start New Work

```bash
# Update main branch
git checkout main
git pull origin main

# Create feature branch
git checkout -b feature/123-new-feature
```

### 2. Make Changes

```bash
# Make changes to files
# ...

# Check status
git status

# Stage changes
git add .
# Or stage specific files
git add src/components/UserCard.tsx

# Commit
git commit -m "feat(users): add user card component"
```

### 3. Keep Branch Updated

```bash
# Fetch latest changes
git fetch origin

# Rebase on main (keep history clean)
git rebase origin/main

# Or merge (if rebase causes issues)
git merge origin/main
```

### 4. Push to Remote

```bash
# First push
git push -u origin feature/123-new-feature

# Subsequent pushes
git push
```

### 5. Create Pull Request

See [Pull Requests](#pull-requests) section below.

---

## Pull Requests

### Creating a PR

1. **Push branch** to remote
2. **Open PR** on GitHub/GitLab
3. **Fill out PR template**:
   ```markdown
   ## Description
   Brief description of changes

   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update

   ## Testing
   - [ ] Tests pass locally
   - [ ] Added new tests
   - [ ] Manual testing completed

   ## Checklist
   - [ ] Code follows style guidelines
   - [ ] Self-review completed
   - [ ] Documentation updated
   - [ ] No new warnings
   ```

### PR Title

Follow commit message format:
```
feat(auth): add user authentication
fix(api): resolve database connection issue
docs: update deployment guide
```

### PR Description

Include:
- **What** changed
- **Why** it changed
- **How** to test it
- **Screenshots** (if UI changes)
- **Related issues** (`Closes #123`)

### Before Creating PR

**Run checks**:
```bash
# Lint code
npm run lint

# Format code
npm run format

# Run tests (when implemented)
npm run test

# Build project
npm run build
```

---

## Code Review

### As a Reviewer

**Check for**:
1. Code quality and readability
2. Follows naming conventions
3. Proper error handling
4. Tests included (when applicable)
5. No hardcoded values
6. Security issues
7. Performance considerations
8. Documentation updated

**Provide constructive feedback**:
```markdown
✅ Good:
"Consider using a more descriptive variable name here for clarity"
"Could we add error handling for this API call?"

❌ Bad:
"This is wrong"
"Fix this"
```

### As a PR Author

**Respond to feedback**:
- Address all comments
- Make requested changes
- Reply to clarify or discuss
- Mark conversations as resolved

**Update PR**:
```bash
# Make changes based on feedback
git add .
git commit -m "refactor: address PR feedback"
git push
```

---

## Best Practices

### ✅ Do

1. **Commit frequently** - Small, logical commits
2. **Write clear commit messages** - Follow conventions
3. **Keep branches up to date** - Rebase on main regularly
4. **Test before pushing** - Run lint, tests, build
5. **Review your own code** before creating PR
6. **Keep PRs small** - Easier to review (< 500 lines preferred)
7. **Delete merged branches** - Keep repository clean
   ```bash
   git branch -d feature/123-completed-feature
   git push origin --delete feature/123-completed-feature
   ```
8. **Use draft PRs** for work in progress
9. **Add co-authors** when pair programming:
   ```
   Co-authored-by: Name <email@example.com>
   ```

### ❌ Don't

1. **Don't commit directly to main** - Always use feature branches
2. **Don't push broken code** - Test before pushing
3. **Don't mix unrelated changes** - One feature per branch
4. **Don't force push** to shared branches
   ```bash
   git push --force  # ❌ Dangerous on shared branches
   ```
5. **Don't commit secrets** - Use `.env` files (gitignored)
6. **Don't use vague commit messages** - Be specific
   ```bash
   git commit -m "fix stuff"        # ❌ Bad
   git commit -m "fix(api): resolve user creation validation error"  # ✅ Good
   ```

---

## Useful Git Commands

### Viewing History

```bash
# View commit history
git log --oneline --graph --all

# View changes in a file
git log -p src/file.ts

# View who changed what
git blame src/file.ts
```

### Undoing Changes

```bash
# Discard local changes
git checkout -- src/file.ts

# Unstage file
git reset HEAD src/file.ts

# Amend last commit
git commit --amend

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1  # ⚠️ Destructive
```

### Stashing

```bash
# Stash changes
git stash

# List stashes
git stash list

# Apply stash
git stash apply

# Apply and remove stash
git stash pop
```

### Cleaning Up

```bash
# Delete local branch
git branch -d feature/old-branch

# Delete remote branch
git push origin --delete feature/old-branch

# Prune deleted remote branches
git fetch --prune
```

---

## Emergency Procedures

### Revert a Commit

```bash
# Revert a commit (creates new commit)
git revert <commit-hash>
git push
```

### Fix Pushed Commit Message

```bash
# Amend last commit message
git commit --amend -m "new message"
git push --force-with-lease  # ⚠️ Use with caution
```

### Recover Deleted Branch

```bash
# Find the commit hash
git reflog

# Recreate branch
git checkout -b feature/recovered <commit-hash>
```

---

**Last Updated**: 2025-11-05
