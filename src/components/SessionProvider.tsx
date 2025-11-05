'use client';

import type { ReactNode } from 'react';

import { SessionProvider as NextAuthSessionProvider } from 'next-auth/react';

interface SessionProviderProps {
  children: ReactNode;
}

export default function SessionProvider({
  children,
}: Readonly<SessionProviderProps>): React.JSX.Element {
  return <NextAuthSessionProvider>{children}</NextAuthSessionProvider>;
}
