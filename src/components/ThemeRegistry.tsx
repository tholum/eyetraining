'use client';

import * as React from 'react';

import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';

import theme from '@/theme/theme';

interface ThemeRegistryProps {
  children: React.ReactNode;
}

export default function ThemeRegistry({
  children,
}: Readonly<ThemeRegistryProps>): React.JSX.Element {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
