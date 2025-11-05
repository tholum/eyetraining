import NextAuth from 'next-auth';
import type { NextAuthConfig } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

import bcrypt from 'bcryptjs';

import { User } from './db/entities/User';
import type { UserRole } from './db/entities/User';
import { getDataSource, initializeDatabase } from './db/init';

export const authConfig: NextAuthConfig = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials.username || !credentials.password) {
          return null;
        }

        try {
          // Initialize database
          await initializeDatabase();
          const dataSource = getDataSource();

          // Find user by username
          const userRepository = dataSource.getRepository(User);
          const user = await userRepository.findOne({
            where: { username: credentials.username as string },
          });

          if (!user) {
            return null;
          }

          // Verify password
          const isPasswordValid = await bcrypt.compare(
            credentials.password as string,
            user.password,
          );

          if (!isPasswordValid) {
            return null;
          }

          // Return user object (without password)
          return {
            id: user.id.toString(),
            name: user.username,
            email: user.email,
            role: user.role,
          };
        } catch (error) {
          console.error('Authentication error:', error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      // User is only populated on sign-in
      if (user.id) {
        token['id'] = user.id;
        token['role'] = user.role;
      }
      return token;
    },
    session({ session, token }) {
      // Populate session user with token data
      // eslint-disable-next-line @typescript-eslint/dot-notation
      session.user['id'] = token['id'] as string;
      // eslint-disable-next-line @typescript-eslint/dot-notation
      session.user['role'] = token['role'] as UserRole;
      return session;
    },
    authorized({ auth, request }) {
      const { pathname } = request.nextUrl;

      // Check if the path is protected (starts with /dashboard)
      if (pathname.startsWith('/dashboard')) {
        // User must be authenticated
        return !!auth?.user;
      }

      // All other paths are allowed
      return true;
    },
  },
  pages: {
    signIn: '/signin',
  },
  session: {
    strategy: 'jwt',
  },
  secret:
    process.env['NEXTAUTH_SECRET'] ??
    process.env['AUTH_SECRET'] ??
    'fallback-secret-for-development',
};

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
