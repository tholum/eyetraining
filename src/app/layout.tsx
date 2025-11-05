import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import 'reflect-metadata';

import { initializeDatabase } from '@/lib/db/init';

import SessionProvider from '@/components/SessionProvider';
import ThemeRegistry from '@/components/ThemeRegistry';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Job Management System',
  description: 'User management and authentication system',
};

// Initialize database on app startup
initializeDatabase().catch((error: unknown) => {
  console.error('Failed to initialize database:', error);
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
        style={{ margin: 0, padding: 0 }}
      >
        <SessionProvider>
          <ThemeRegistry>{children}</ThemeRegistry>
        </SessionProvider>
      </body>
    </html>
  );
}
