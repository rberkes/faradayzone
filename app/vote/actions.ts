"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { isNextMonthSlug } from "@/lib/next-month";
import { ensurePreorderAccount } from "@/lib/preorder-account";
import { saveVote } from "@/lib/votes";

export async function castNextMonthVote(productSlug: string) {
  const { userId } = await auth();
  if (!userId) {
    return { ok: false as const, error: "sign-in" };
  }
  if (!isNextMonthSlug(productSlug)) {
    return { ok: false as const, error: "unknown" };
  }

  await saveVote(userId, productSlug);
  await ensurePreorderAccount();
  revalidatePath("/");
  return { ok: true as const, productSlug };
}
