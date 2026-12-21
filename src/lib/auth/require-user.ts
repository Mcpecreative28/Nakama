import "server-only";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { users } from "@/db/schema";

export async function requireUser() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const [account] = await db
    .select({ role: users.role, isBanned: users.isBanned, deletedAt: users.deletedAt })
    .from(users)
    .where(eq(users.id, session.user.id))
    .limit(1);

  if (!account || account.isBanned || account.deletedAt) {
    redirect("/login");
  }

  return { ...session.user, role: account.role };
}

export async function requireRole(allowedRoles: Array<"user" | "moderator" | "admin">) {
  const user = await requireUser();

  if (!allowedRoles.includes(user.role)) {
    redirect("/");
  }

  return user;
}
