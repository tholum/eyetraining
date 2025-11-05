# Styling Guide

> **Framework**: Material UI (MUI) 7
> **Removed**: Tailwind CSS

This document outlines styling standards using Material UI's theming system and the `sx` prop.

## Table of Contents

- [Overview](#overview)
- [Theme Configuration](#theme-configuration)
- [Using the sx Prop](#using-the-sx-prop)
- [Component Styling](#component-styling)
- [Responsive Design](#responsive-design)
- [Color Usage](#color-usage)
- [Typography](#typography)
- [Spacing](#spacing)
- [Best Practices](#best-practices)

---

## Overview

We use **Material UI exclusively** for styling. All component styling should use:

1. **MUI's `sx` prop** - Primary styling method
2. **Theme system** - Centralized design tokens
3. **MUI components** - Pre-styled components

**Tailwind CSS has been removed** from this project.

---

## Theme Configuration

### Theme File

```typescript
// src/theme/theme.ts
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
    },
    error: {
      main: '#f44336',
    },
    warning: {
      main: '#ff9800',
    },
    success: {
      main: '#4caf50',
    },
    background: {
      default: '#fafafa',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
    },
  },
  spacing: 8,  // Base spacing unit
  shape: {
    borderRadius: 8,
  },
});
```

### Using Theme in App

```typescript
// src/app/layout.tsx
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from '@/theme/theme';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

---

## Using the sx Prop

### Basic Usage

```typescript
import { Box, Typography } from '@mui/material';

export function Component() {
  return (
    <Box sx={{ padding: 2, backgroundColor: 'background.paper' }}>
      <Typography sx={{ color: 'primary.main', fontWeight: 'bold' }}>
        Hello
      </Typography>
    </Box>
  );
}
```

### Theme Access

```typescript
<Box
  sx={{
    backgroundColor: 'primary.main',      // Theme color
    color: 'primary.contrastText',       // Accessible contrast
    padding: (theme) => theme.spacing(2), // Theme spacing
    borderRadius: (theme) => theme.shape.borderRadius,
  }}
>
  Content
</Box>
```

### Responsive Styles

```typescript
<Box
  sx={{
    width: {
      xs: '100%',    // Mobile
      sm: '80%',     // Tablet
      md: '60%',     // Desktop
      lg: '50%',     // Large desktop
    },
    padding: {
      xs: 1,
      md: 3,
    },
  }}
>
  Responsive content
</Box>
```

### Pseudo-classes

```typescript
<Box
  sx={{
    '&:hover': {
      backgroundColor: 'primary.light',
    },
    '&:focus': {
      outline: '2px solid',
      outlineColor: 'primary.main',
    },
    '& .MuiButton-root': {
      margin: 1,
    },
  }}
>
  Hover me
</Box>
```

---

## Component Styling

### MUI Components

**Always use MUI components** instead of HTML elements:

```typescript
// ✅ Good - Use MUI components
import { Box, Typography, Button, TextField } from '@mui/material';

<Box sx={{ display: 'flex', gap: 2 }}>
  <Typography variant="h6">Title</Typography>
  <Button variant="contained">Click me</Button>
  <TextField label="Email" />
</Box>

// ❌ Bad - Don't use raw HTML
<div style={{ display: 'flex' }}>
  <h6>Title</h6>
  <button>Click me</button>
  <input placeholder="Email" />
</div>
```

### Component Variants

```typescript
// Button variants
<Button variant="contained">Contained</Button>
<Button variant="outlined">Outlined</Button>
<Button variant="text">Text</Button>

// Typography variants
<Typography variant="h1">Heading 1</Typography>
<Typography variant="h2">Heading 2</Typography>
<Typography variant="body1">Body text</Typography>
<Typography variant="caption">Caption</Typography>
```

### Custom Styled Components

For reusable styled components:

```typescript
import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';

const StyledCard = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[1],
  '&:hover': {
    boxShadow: theme.shadows[4],
  },
}));

// Usage
<StyledCard>Card content</StyledCard>
```

---

## Responsive Design

### Breakpoints

```typescript
theme.breakpoints.values = {
  xs: 0,      // Phone
  sm: 600,    // Tablet
  md: 900,    // Small laptop
  lg: 1200,   // Desktop
  xl: 1536,   // Large desktop
};
```

### Usage

```typescript
import { useMediaQuery, useTheme } from '@mui/material';

export function ResponsiveComponent() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        flexDirection: isMobile ? 'column' : 'row',
        // Or use responsive object
        flexDirection: {
          xs: 'column',
          md: 'row',
        },
      }}
    >
      Content
    </Box>
  );
}
```

---

## Color Usage

### Palette Colors

```typescript
// ✅ Good - Use theme colors
<Box sx={{ color: 'primary.main' }}>Primary</Box>
<Box sx={{ color: 'secondary.main' }}>Secondary</Box>
<Box sx={{ color: 'error.main' }}>Error</Box>
<Box sx={{ color: 'success.main' }}>Success</Box>
<Box sx={{ color: 'warning.main' }}>Warning</Box>
<Box sx={{ color: 'text.primary' }}>Text</Box>
<Box sx={{ color: 'text.secondary' }}>Secondary text</Box>

// ❌ Bad - Hardcoded colors
<Box sx={{ color: '#1976d2' }}>Blue</Box>
```

### Background Colors

```typescript
<Box sx={{ backgroundColor: 'background.default' }}>Default bg</Box>
<Box sx={{ backgroundColor: 'background.paper' }}>Paper bg</Box>
<Box sx={{ backgroundColor: 'primary.main', color: 'primary.contrastText' }}>
  Accessible text on primary background
</Box>
```

---

## Typography

### Variants

```typescript
<Typography variant="h1">Heading 1</Typography>
<Typography variant="h2">Heading 2</Typography>
<Typography variant="h3">Heading 3</Typography>
<Typography variant="h4">Heading 4</Typography>
<Typography variant="h5">Heading 5</Typography>
<Typography variant="h6">Heading 6</Typography>
<Typography variant="body1">Body 1 (default)</Typography>
<Typography variant="body2">Body 2 (smaller)</Typography>
<Typography variant="subtitle1">Subtitle 1</Typography>
<Typography variant="subtitle2">Subtitle 2</Typography>
<Typography variant="caption">Caption</Typography>
<Typography variant="overline">Overline</Typography>
```

### Custom Typography

```typescript
<Typography
  sx={{
    fontWeight: 'bold',
    fontSize: '1.2rem',
    color: 'text.primary',
    lineHeight: 1.5,
    letterSpacing: '0.5px',
  }}
>
  Custom text
</Typography>
```

---

## Spacing

### Spacing Scale

MUI's default spacing scale (8px base):

```typescript
sx={{ padding: 1 }}    // 8px
sx={{ padding: 2 }}    // 16px
sx={{ padding: 3 }}    // 24px
sx={{ margin: 1 }}     // 8px
sx={{ gap: 2 }}        // 16px
```

### Common Spacing Patterns

```typescript
// Padding
<Box sx={{ p: 2 }}>All sides</Box>
<Box sx={{ px: 2, py: 1 }}>Horizontal & vertical</Box>
<Box sx={{ pt: 1, pb: 2, pl: 1, pr: 1 }}>Individual sides</Box>

// Margin
<Box sx={{ m: 2 }}>All sides</Box>
<Box sx={{ mx: 'auto' }}>Centered</Box>
<Box sx={{ mt: 2, mb: 3 }}>Top & bottom</Box>

// Gap (for flex/grid)
<Box sx={{ display: 'flex', gap: 2 }}>Children with gap</Box>
```

---

## Best Practices

### ✅ Do

1. **Use MUI components** instead of HTML elements
2. **Use theme values** for colors, spacing, typography
3. **Use responsive objects** for breakpoint-specific styles
4. **Use `sx` prop** for component-specific styles
5. **Use styled components** for reusable patterns
6. **Ensure accessibility** - use proper color contrast
7. **Use semantic HTML** through MUI components
   ```typescript
   <Typography component="h1" variant="h3">Title</Typography>
   ```

### ❌ Don't

1. **Don't hardcode colors** - use theme palette
2. **Don't use inline styles** object - use `sx` prop
3. **Don't mix styling approaches** (no CSS modules, styled-components)
4. **Don't use CSS classes** - use `sx` or styled components
5. **Don't forget responsive design**
6. **Don't use raw HTML elements** when MUI component exists
7. **Don't use `!important`** - fix specificity issues properly

---

## Layout Patterns

### Flex Container

```typescript
<Box
  sx={{
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 2,
  }}
>
  <div>Item 1</div>
  <div>Item 2</div>
</Box>
```

### Grid Layout

```typescript
import { Grid } from '@mui/material';

<Grid container spacing={2}>
  <Grid item xs={12} md={6}>Column 1</Grid>
  <Grid item xs={12} md={6}>Column 2</Grid>
</Grid>
```

### Centered Content

```typescript
<Box
  sx={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
  }}
>
  Centered content
</Box>
```

---

**Last Updated**: 2025-11-05
