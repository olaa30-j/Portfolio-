import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import { Prisma8Adapter } from '@/lib/auth-adapter'

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: Prisma8Adapter(),
  session: { strategy: 'jwt' },
  providers: [Google],
  pages: { signIn: '/login' },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.email === process.env.ADMIN_EMAIL ? 'ADMIN' : 'USER'
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = (token.role as string) ?? 'USER'
      }
      return session
    },
  },
})
