import { and, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { nextMonthVotes } from "@/db/schema";
import {
  isNextMonthSlug,
  nextMonthPoll,
  nextMonthProducts,
  type NextMonthSlug,
} from "@/lib/next-month";

export type VoteBoard = {
  pollId: string;
  month: string;
  total: number;
  myVote: NextMonthSlug | null;
  counts: Record<NextMonthSlug, number>;
};

function emptyCounts(): Record<NextMonthSlug, number> {
  return Object.fromEntries(
    nextMonthProducts.map((product) => [product.slug, 0]),
  ) as Record<NextMonthSlug, number>;
}

export function emptyVoteBoard(myVote: NextMonthSlug | null = null): VoteBoard {
  return {
    pollId: nextMonthPoll.id,
    month: nextMonthPoll.month,
    total: 0,
    myVote,
    counts: emptyCounts(),
  };
}

export async function getVoteBoard(userId: string | null): Promise<VoteBoard> {
  try {
    const db = getDb();
    const rows = await db
      .select({
        clerkUserId: nextMonthVotes.clerkUserId,
        productSlug: nextMonthVotes.productSlug,
      })
      .from(nextMonthVotes)
      .where(eq(nextMonthVotes.pollId, nextMonthPoll.id));

    const counts = emptyCounts();
    let myVote: NextMonthSlug | null = null;

    for (const row of rows) {
      if (!isNextMonthSlug(row.productSlug)) {
        continue;
      }
      counts[row.productSlug] += 1;
      if (userId && row.clerkUserId === userId) {
        myVote = row.productSlug;
      }
    }

    return {
      pollId: nextMonthPoll.id,
      month: nextMonthPoll.month,
      total: rows.filter((row) => isNextMonthSlug(row.productSlug)).length,
      myVote,
      counts,
    };
  } catch (error) {
    console.error("getVoteBoard", error);
    return emptyVoteBoard();
  }
}

export async function saveVote(userId: string, productSlug: NextMonthSlug) {
  const db = getDb();
  const existing = await db
    .select()
    .from(nextMonthVotes)
    .where(
      and(
        eq(nextMonthVotes.pollId, nextMonthPoll.id),
        eq(nextMonthVotes.clerkUserId, userId),
      ),
    )
    .limit(1);

  if (existing[0]) {
    await db
      .update(nextMonthVotes)
      .set({ productSlug, updatedAt: new Date() })
      .where(
        and(
          eq(nextMonthVotes.pollId, nextMonthPoll.id),
          eq(nextMonthVotes.clerkUserId, userId),
        ),
      );
    return;
  }

  await db.insert(nextMonthVotes).values({
    pollId: nextMonthPoll.id,
    clerkUserId: userId,
    productSlug,
  });
}
