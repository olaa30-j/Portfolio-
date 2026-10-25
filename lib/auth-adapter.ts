import type { Adapter, AdapterUser, AdapterAccount } from 'next-auth/adapters'
import { db } from './db'

export function Prisma8Adapter(): Adapter {
  return {
    async createUser(user: Omit<AdapterUser, 'id'>) {
      const result = await db.orm.public.User.create({
        data: {
          email: user.email,
          name: user.name,
          image: user.image,
          emailVerified: user.emailVerified,
        },
      })
      return result as AdapterUser
    },

    async getUser(id: string) {
      const user = await db.orm.public.User
        .where({ id })
        .first()
      return (user as AdapterUser) ?? null
    },

    async getUserByEmail(email: string) {
      const user = await db.orm.public.User
        .where({ email })
        .first()
      return (user as AdapterUser) ?? null
    },

    async getUserByAccount({ providerAccountId, provider }: { providerAccountId: string; provider: string }) {
      const account = await db.orm.public.Account
        .where({ providerAccountId, provider })
        .first()
      
      if (!account) return null

      const user = await db.orm.public.User
        .where({ id: account.userId })
        .first()
      return (user as AdapterUser) ?? null
    },

    async updateUser(user: Partial<AdapterUser> & Pick<AdapterUser, 'id'>) {
      const result = await db.orm.public.User
        .where({ id: user.id })
        .update({
          name: user.name,
          email: user.email,
          image: user.image,
          emailVerified: user.emailVerified,
        })
      return result as AdapterUser
    },

    async linkAccount(account: AdapterAccount) {
      await db.orm.public.Account.create({
        data: {
          userId: account.userId,
          type: account.type,
          provider: account.provider,
          providerAccountId: account.providerAccountId,
          refresh_token: account.refresh_token,
          access_token: account.access_token,
          expires_at: account.expires_at,
          token_type: account.token_type,
          scope: account.scope,
          id_token: account.id_token,
          session_state: account.session_state ?? undefined,
        },
      })
    },
  }
}