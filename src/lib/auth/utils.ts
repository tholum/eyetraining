import type { Session } from 'next-auth';

import { auth } from '../auth';
import { UserRole } from '../db/entities/User';

export async function getSession(): Promise<Session | null> {
  return await auth();
}

export async function requireAuth(): Promise<Session> {
  const session = await getSession();
  if (!session?.user) {
    throw new Error('Unauthorized');
  }
  return session;
}

export async function requireAdmin(): Promise<Session> {
  const session = await requireAuth();
  if (session.user.role !== UserRole.ADMIN) {
    throw new Error('Admin access required');
  }
  return session;
}
