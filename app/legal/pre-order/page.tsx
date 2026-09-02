import type { Metadata } from "next";
import Link from "next/link";
import { productOfTheMonth } from "@/lib/campaign";
import {
  refundPolicy,
  sellerLine,
  shipPromise,
  vendor,
} from "@/lib/legal";

export const metadata: Metadata = {
  title: "Pre-order terms",
  description:
    "Faraday Zone pre-order: pay now. Estimated delivery December 2026. Full refund if we miss that month.",
};

export default function PreOrderTermsPage() {
  const product = productOfTheMonth.product;

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 bg-white px-4 py-16 text-black sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Pre-order terms</h1>
      <p className="mt-6 text-base leading-7">
        Faraday Zone is the storefront. The seller is {vendor.legalName}, an
        Ohio LLC. Faraday Zone takes pre-order money for Faraday Zone products.
        This is a Faraday Zone purchase. You pay now.
      </p>
      <h2 className="mt-10 text-2xl font-semibold tracking-tight">
        Estimated delivery
      </h2>
      <p className="mt-4 text-base leading-7">{shipPromise.full}</p>
      <p className="mt-4 text-base leading-7">
        {product.name}. {product.priceLabel}. Estimated delivery{" "}
        {shipPromise.headline} is stated so California Business and Professions
        Code § 17538 and the FTC mail-order rule do not default this order to 30
        days.
      </p>
      <h2 className="mt-10 text-2xl font-semibold tracking-tight">
        Updates
      </h2>
      <p className="mt-4 text-base leading-7">
        Create a Faraday Zone account to read the launch log. Faraday Zone posts
        there as this run moves, and emails the latest post every Monday. Not
        marketing. Updates only. You can unsubscribe from the email and still
        read updates after you sign in.
      </p>
      <h2 className="mt-10 text-2xl font-semibold tracking-tight">If we are late</h2>
      <p className="mt-4 text-base leading-7">
        {shipPromise.miss} Email{" "}
        <a className="underline" href={`mailto:${vendor.email}`}>
          {vendor.email}
        </a>
        .
      </p>
      <h2 className="mt-10 text-2xl font-semibold tracking-tight">Refunds</h2>
      <p className="mt-4 text-base leading-7">{refundPolicy.summary}</p>
      <p className="mt-4 text-base leading-7">{refundPolicy.how}</p>
      <h2 className="mt-10 text-2xl font-semibold tracking-tight">Seller</h2>
      <p className="mt-4 text-base leading-7">
        {sellerLine}
        <br />
        {vendor.streetAddress}
        <br />
        {vendor.email}
      </p>
      <p className="mt-10">
        <Link href="/" className="underline">
          This month’s launch
        </Link>
      </p>
    </main>
  );
}
