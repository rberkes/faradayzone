import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { LaunchUpdates } from "@/components/LaunchUpdates";
import { productOfTheMonth } from "@/lib/campaign";
import { refundPolicy, shipPromise, vendor } from "@/lib/legal";
import { ensurePreorderAccount } from "@/lib/preorder-account";
import { currentShipmentStatus } from "@/lib/shipment-status";

export const metadata: Metadata = {
  title: "Updates",
  description:
    "Faraday Zone launch updates. Sign in to read this week’s post. Same facts we email every Monday.",
};

export default async function AccountPage() {
  await auth.protect();
  const account = await ensurePreorderAccount();
  const product = productOfTheMonth.product;
  const latest = currentShipmentStatus;

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 bg-white px-4 py-16 text-black sm:px-6">
      <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
        Your Faraday Zone account
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">Updates</h1>
      <p className="mt-4 text-base leading-7 text-neutral-700">
        This is the Faraday Zone log for {product.name}. We post here as the
        launch moves. Every Monday we email the latest post. Estimated delivery{" "}
        {shipPromise.headline}.
      </p>

      <section className="mt-10 border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
          Latest
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">
          {latest.headline}
        </h2>
        <p className="mt-2 text-sm text-neutral-500">{latest.weekOf}</p>
        <dl className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
          <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
            <dt className="text-sm text-neutral-500">Estimated delivery</dt>
            <dd>
              {shipPromise.headline}
              <span className="mt-1 block text-neutral-600">
                {shipPromise.schedule}
              </span>
            </dd>
          </div>
          <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
            <dt className="text-sm text-neutral-500">Signed up</dt>
            <dd>
              {account?.createdAt
                ? account.createdAt.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })
                : "Today"}
            </dd>
          </div>
          <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
            <dt className="text-sm text-neutral-500">Monday email</dt>
            <dd>{account?.email ?? vendor.email}</dd>
          </div>
          <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
            <dt className="text-sm text-neutral-500">Last email</dt>
            <dd>
              {account?.lastStatusEmailAt
                ? account.lastStatusEmailAt.toLocaleDateString("en-US")
                : "Not sent yet — first Monday after you sign up"}
            </dd>
          </div>
        </dl>
      </section>

      <h2 id="updates" className="mt-14 text-2xl font-semibold tracking-tight">
        All updates
      </h2>
      <p className="mt-3 text-sm leading-6 text-neutral-600">
        Newest first. Same posts as the Monday email.
      </p>
      <LaunchUpdates />

      <p className="mt-10 text-sm leading-6 text-neutral-600">
        {refundPolicy.summary}{" "}
        <Link href="/legal/pre-order" className="underline">
          Pre-order terms
        </Link>
        .
      </p>
      <p className="mt-4">
        <Link href={`/products/${product.slug}#pre-order`} className="underline">
          Back to this month’s pre-order
        </Link>
      </p>
    </main>
  );
}
