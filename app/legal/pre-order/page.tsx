import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { productOfTheMonth } from "@/lib/campaign";
import { refundPolicy, shipPromise, vendor } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Pre-order terms",
  description:
    "Faraday Zone pre-order: pay now. Estimated delivery December 2026. Full refund if we miss that month.",
};

export default function PreOrderTermsPage() {
  const product = productOfTheMonth.product;

  return (
    <LegalPage title="Pre-order terms">
      <p>
        Faraday Zone takes pre-order money for Faraday Zone products. This is a
        Faraday Zone purchase. You pay now.
      </p>
      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        Estimated delivery
      </h2>
      <p>{shipPromise.full}</p>
      <p>
        {product.name}. {product.priceLabel}. Estimated delivery{" "}
        {shipPromise.headline} is stated so California Business and Professions
        Code § 17538 and the FTC mail-order rule do not default this order to 30
        days.
      </p>
      <h2 className="pt-4 text-2xl font-semibold tracking-tight">Updates</h2>
      <p>
        Create a Faraday Zone account to read the launch log. Faraday Zone posts
        there as this run moves, and emails the latest post every Monday. Not
        marketing. Updates only. You can unsubscribe from the email and still
        read updates after you sign in.
      </p>
      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        If we are late
      </h2>
      <p>
        {shipPromise.miss} Email{" "}
        <a className="underline" href={`mailto:${vendor.email}`}>
          {vendor.email}
        </a>
        .
      </p>
      <h2 className="pt-4 text-2xl font-semibold tracking-tight">Refunds</h2>
      <p>{refundPolicy.summary}</p>
      <p>{refundPolicy.how}</p>
      <h2 className="pt-4 text-2xl font-semibold tracking-tight">Contact</h2>
      <p>
        <a className="underline" href={`mailto:${vendor.email}`}>
          {vendor.email}
        </a>
      </p>
      <p>
        <Link href="/" className="underline">
          This month’s launch
        </Link>
      </p>
    </LegalPage>
  );
}
