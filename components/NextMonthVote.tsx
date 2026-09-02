"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { castNextMonthVote } from "@/app/vote/actions";
import { ShareButton } from "@/components/ShareButton";
import { nextMonthPoll, nextMonthProducts } from "@/lib/next-month";
import { voteShare } from "@/lib/share";
import type { VoteBoard } from "@/lib/votes";

type Card = {
  slug: (typeof nextMonthProducts)[number]["slug"];
  name: string;
  line: string;
  summary: string;
  href: string | null;
  image: string | null;
};

export function NextMonthVote({
  board,
  cards,
  signedIn,
  highlightedSlug,
}: {
  board: VoteBoard;
  cards: Card[];
  signedIn: boolean;
  highlightedSlug?: string | null;
}) {
  const router = useRouter();
  const [pendingSlug, setPendingSlug] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!highlightedSlug) {
      return;
    }
    document
      .getElementById(`vote-${highlightedSlug}`)
      ?.scrollIntoView({ block: "center" });
  }, [highlightedSlug]);

  function vote(slug: Card["slug"]) {
    setError(null);
    setPendingSlug(slug);
    startTransition(async () => {
      const result = await castNextMonthVote(slug);
      setPendingSlug(null);
      if (!result.ok) {
        setError(
          result.error === "sign-in"
            ? "Sign in to vote."
            : "That vote did not save. Try again.",
        );
        return;
      }
      router.refresh();
    });
  }

  const leading = cards.reduce((best, card) => {
    const votes = board.counts[card.slug];
    const bestVotes = board.counts[best.slug];
    return votes > bestVotes ? card : best;
  }, cards[0]);
  const leadingVotes = board.counts[leading.slug];
  const myPick = cards.find((card) => card.slug === board.myVote);
  const share = myPick
    ? voteShare(myPick.name, myPick.slug)
    : voteShare();

  return (
    <section id="next-month" className="border-t border-neutral-200 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
          {nextMonthPoll.month}
        </p>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {nextMonthPoll.heading}
          </h2>
          <ShareButton
            title={share.title}
            text={share.text}
            path={share.path}
            label={myPick ? "Share your pick" : "Share the vote"}
          />
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-600">
          {nextMonthPoll.lede}
        </p>
        <p className="mt-4 text-sm text-neutral-500">
          {board.total === 1 ? "1 vote" : `${board.total} votes`}
          {board.myVote ? " · You already voted. Pick another card to change it." : null}
          {leadingVotes > 0 ? ` · Leading: ${leading.name}` : null}
        </p>
        {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => {
            const votes = board.counts[card.slug];
            const percent =
              board.total === 0 ? 0 : Math.round((votes / board.total) * 100);
            const selected = board.myVote === card.slug;
            const highlighted = highlightedSlug === card.slug;
            const busy = isPending && pendingSlug === card.slug;
            const signInHref = `/sign-in?redirect_url=${encodeURIComponent(`/?pick=${card.slug}#next-month`)}`;
            const pickShare = voteShare(card.name, card.slug);

            return (
              <li key={card.slug}>
                <article
                  id={`vote-${card.slug}`}
                  className={`flex h-full flex-col border ${
                    selected || highlighted
                      ? "border-header bg-neutral-50"
                      : "border-neutral-200 bg-white"
                  }`}
                >
                  {card.image ? (
                    <Image
                      src={card.image}
                      alt=""
                      width={800}
                      height={600}
                      className="aspect-[4/3] w-full object-cover"
                      unoptimized={card.image.startsWith("http")}
                    />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-neutral-50 text-center text-sm uppercase tracking-[0.18em] text-neutral-500">
                      Photo coming
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">
                      {card.line}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight">
                      {card.href ? (
                        <Link href={card.href} className="underline-offset-2 hover:underline">
                          {card.name}
                        </Link>
                      ) : (
                        card.name
                      )}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-neutral-700">
                      {card.summary}
                    </p>
                    <div className="mt-4 h-1 w-full bg-neutral-200">
                      <div
                        className="h-1 bg-header"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <p className="mt-2 text-sm text-neutral-500">
                      {votes === 1 ? "1 vote" : `${votes} votes`} · {percent}%
                    </p>
                    {signedIn ? (
                      <button
                        type="button"
                        onClick={() => vote(card.slug)}
                        disabled={isPending}
                        className={`mt-4 inline-flex h-11 w-full items-center justify-center px-4 text-sm font-medium ${
                          selected
                            ? "bg-header text-header-foreground"
                            : "border border-neutral-200"
                        }`}
                      >
                        {busy ? "Saving…" : selected ? "Your vote" : "Vote"}
                      </button>
                    ) : (
                      <Link
                        href={signInHref}
                        className="mt-4 inline-flex h-11 w-full items-center justify-center border border-neutral-200 px-4 text-sm font-medium"
                      >
                        Sign in to vote
                      </Link>
                    )}
                    <div className="mt-3">
                      <ShareButton
                        title={pickShare.title}
                        text={pickShare.text}
                        path={pickShare.path}
                        label="Send this pick"
                        variant="text"
                      />
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
