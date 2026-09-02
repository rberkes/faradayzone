import type { Metadata } from "next";
import Link from "next/link";
import { refundPolicy, sellerLine, vendor } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Refunds",
  description: "Faraday Zone refund policy for pre-orders.",
};

export default function RefundsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 bg-white px-4 py-16 text-black sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Refunds</h1>
      <p className="mt-6 text-base leading-7">{refundPolicy.summary}</p>
      <p className="mt-4 text-base leading-7">{refundPolicy.how}</p>
      <p className="mt-4 text-base leading-7">
        {sellerLine}
        <br />
        {vendor.streetAddress}
      </p>
      <p className="mt-10">
        <Link href="/legal/pre-order" className="underline">
          Pre-order terms
        </Link>
      </p>
    </main>
  );
}
