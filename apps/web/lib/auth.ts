import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { authenticateUser } from '@/lib/mongodb-auth';

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        identifier: { label: 'Username or Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.identifier || !credentials?.password) return null;
        
        try {
          const user = await authenticateUser(credentials.identifier, credentials.password);
          if (!user) return null;
          
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            username: user.username,
            plan: user.plan,
          };
        } catch (e) {
          console.error('[Auth] Login error:', e);
          return null;
        }
      },
    }),
  ],
  session: { strategy: 'jwt' as const, maxAge: 30 * 24 * 60 * 60 }, // 30 days
  pages: { signIn: '/login' },
  callbacks: {
    async jwt({ token, user }: { token: any; user?: any }) {
      if (user) {
        token.id = user.id;
        token.username = user.username;
        token.plan = user.plan || 'free';
      }
      return token;
    },
    async session({ session, token }: { session: any; token: any }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.username = token.username;
        session.user.plan = token.plan || 'free';
      }
      return session;
    },
  },
};
