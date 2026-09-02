import { eq, isNull } from "drizzle-orm";
import { getDb } from "@/db";
import { preorderAccounts } from "@/db/schema";
import { sendShipmentStatusEmail } from "@/lib/email";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization");
  if (!secret || authHeader !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const db = getDb();
  const accounts = await db
    .select()
    .from(preorderAccounts)
    .where(isNull(preorderAccounts.unsubscribed));

  let sent = 0;
  let skipped = 0;
  const errors: string[] = [];

  for (const account of accounts) {
    try {
      const result = await sendShipmentStatusEmail(
        account.email,
        account.unsubscribeToken,
      );
      if (result.skipped) {
        skipped += 1;
        continue;
      }
      await db
        .update(preorderAccounts)
        .set({
          lastStatusEmailAt: new Date(),
          emailsSent: account.emailsSent + 1,
        })
        .where(eq(preorderAccounts.clerkUserId, account.clerkUserId));
      sent += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "send failed";
      console.error("weekly-status", account.email, message);
      errors.push(message);
    }
  }

  return Response.json({ ok: true, sent, skipped, errors: errors.length });
}
