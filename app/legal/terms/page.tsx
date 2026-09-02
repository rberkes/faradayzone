import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { vendor } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms for using faradayzone.com.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use">
      <p>
        Faraday Zone operates faradayzone.com. Using this site means you agree
        to these terms. Faraday Zone pre-orders also follow the{" "}
        <Link href="/legal/pre-order" className="underline">
          pre-order terms
        </Link>{" "}
        and{" "}
        <Link href="/legal/refunds" className="underline">
          refunds
        </Link>
        .
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">The site</h2>
      <p>
        Faraday Zone is a monthly Faraday Zone launch plus a shop of other
        makers. Faraday Zone products check out here. Partner products check
        out on the maker’s site. Those makers’ terms apply to those purchases.
      </p>
      <p>
        You must be old enough to form a contract in your state, or have a
        parent or guardian agree for you.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        Accounts and votes
      </h2>
      <p>
        A Faraday Zone account is for the launch log and the October vote. Keep
        your login to yourself. Faraday Zone can close an account used to abuse
        the site or stuff votes.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">Orders</h2>
      <p>
        A Faraday Zone pre-order is a purchase. You pay now. Estimated delivery
        and refunds are on the pre-order pages. Faraday Zone can refuse or
        cancel an order that looks fraudulent and refund it.
      </p>
      <p>
        Photos and copy describe the product as honestly as we can. A screen
        will not match a physical sample exactly.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        What you may not do
      </h2>
      <p>
        Do not break the law on this site. Do not scrape it in a way that harms
        the service. Do not copy Faraday Zone product photos or copy for your
        own shop without permission. Do not try to break into accounts or the
        cart.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">Content</h2>
      <p>
        Faraday Zone owns the Faraday Zone name, logo, and the pages we publish
        here, except where another maker’s name or product is shown. Partner
        names belong to those makers.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        No extra promises
      </h2>
      <p>
        The site is provided as it stands. Faraday Zone does not promise it will
        always be up. Product warranties, if any, will be stated on the product
        page. Faraday Zone’s refund promise for missed delivery is in the
        pre-order terms.
      </p>
      <p>
        Faraday Zone is not liable for partner sites you leave to. Faraday
        Zone’s liability for Faraday Zone products is limited to the amount you
        paid Faraday Zone for that order, except where the law does not allow
        that limit.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">Changes</h2>
      <p>
        Faraday Zone can change these terms by posting a new date on this page.
        Keep using the site after that and the new terms apply.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">Contact</h2>
      <p>
        <a className="underline" href={`mailto:${vendor.email}`}>
          {vendor.email}
        </a>
      </p>
    </LegalPage>
  );
}
