import NextAuth from "next-auth";
import type { Provider } from "next-auth/providers";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { accounts, sessions, users, verificationTokens } from "@/db/schema";

const providers: Provider[] = [];

if (process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET) {
  providers.push(Google);
}

if (process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET) {
  providers.push(GitHub);
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: DrizzleAdapter(db, {
    usersTable: users,
    accountsTable: accounts,
    sessionsTable: sessions,
    verificationTokensTable: verificationTokens
  }),
  providers,
  session: { strategy: "database" },
  pages: { signIn: "/login" },
  trustHost: true,
  callbacks: {
    async signIn({ user }) {
      if (!user.id) return true;

      const [existingUser] = await db
        .select({ isBanned: users.isBanned, deletedAt: users.deletedAt })
        .from(users)
        .where(eq(users.id, user.id))
        .limit(1);

      if (!existingUser) return true;
      return !existingUser.isBanned && existingUser.deletedAt === null;
    },
    async session({ session, user }) {
      if (!session.user) return session;

      const [account] = await db
        .select({ role: users.role, isBanned: users.isBanned, deletedAt: users.deletedAt })
        .from(users)
        .where(eq(users.id, user.id))
        .limit(1);

      if (!account || account.isBanned || account.deletedAt) {
        await db.delete(sessions).where(eq(sessions.userId, user.id));
        return { ...session, expires: new Date(0).toISOString() };
      }

      session.user.id = user.id;
      session.user.role = account.role;
      return session;
    }
  }
});
