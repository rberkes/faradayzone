import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { preorderAccounts } from "@/db/schema";
import { productOfTheMonth } from "@/lib/campaign";
import { sendShipmentStatusEmail } from "@/lib/email";

export async function ensurePreorderAccount() {
  const user = await currentUser();
  const email = user?.emailAddresses[0]?.emailAddress;
  if (!user || !email) {
    return null;
  }

  const db = getDb();
  const existing = await db
    .select()
    .from(preorderAccounts)
    .where(eq(preorderAccounts.clerkUserId, user.id))
    .limit(1);

  if (existing[0]) {
    return existing[0];
  }

  const unsubscribeToken = crypto.randomUUID();

  await db.insert(preorderAccounts).values({
    clerkUserId: user.id,
    email,
    productSlug: productOfTheMonth.product.slug,
    unsubscribeToken,
  });

  try {
    const result = await sendShipmentStatusEmail(
      email,
      unsubscribeToken,
      "welcome",
    );
    if (!result.skipped) {
      await db
        .update(preorderAccounts)
        .set({
          lastStatusEmailAt: new Date(),
          emailsSent: 1,
        })
        .where(eq(preorderAccounts.clerkUserId, user.id));
    }
  } catch (error) {
    console.error("welcome-status-email", email, error);
  }

  const created = await db
    .select()
    .from(preorderAccounts)
    .where(eq(preorderAccounts.clerkUserId, user.id))
    .limit(1);

  return created[0] ?? null;
}
