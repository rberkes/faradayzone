import type { Metadata } from "next";
import Link from "next/link";
import { unsubscribeByToken } from "@/lib/unsubscribe";

export const metadata: Metadata = {
  title: "Unsubscribe",
  description: "Stop Faraday Zone Monday update emails.",
};

export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  const result = token ? await unsubscribeByToken(token) : { ok: false as const };

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 bg-white px-4 py-16 text-black sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Unsubscribe</h1>
      {result.ok ? (
        <p className="mt-6 text-base leading-7">
          Monday update emails are off. You can still sign in and read updates
          on Faraday Zone.
        </p>
      ) : (
        <p className="mt-6 text-base leading-7">
          That unsubscribe link is missing or already invalid. Email
          hello@faradayzone.com if you still get update mail.
        </p>
      )}
      <p className="mt-10">
        <Link href="/account" className="underline">
          Updates
        </Link>
      </p>
    </main>
  );
}
