import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { preorderAccounts } from "@/db/schema";

export async function unsubscribeByToken(token: string) {
  if (!token) {
    return { ok: false as const, reason: "missing" };
  }

  const db = getDb();
  const existing = await db
    .select()
    .from(preorderAccounts)
    .where(eq(preorderAccounts.unsubscribeToken, token))
    .limit(1);

  if (!existing[0]) {
    return { ok: false as const, reason: "unknown" };
  }

  if (!existing[0].unsubscribed) {
    await db
      .update(preorderAccounts)
      .set({ unsubscribed: new Date() })
      .where(eq(preorderAccounts.unsubscribeToken, token));
  }

  return { ok: true as const, email: existing[0].email };
}
