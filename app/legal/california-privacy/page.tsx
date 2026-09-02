import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { vendor } from "@/lib/legal";

export const metadata: Metadata = {
  title: "California privacy",
  description:
    "California privacy notice for Faraday Zone customers and site visitors.",
};

export default function CaliforniaPrivacyPage() {
  return (
    <LegalPage title="California privacy">
      <p>
        This notice is for California residents. It sits with the{" "}
        <Link href="/legal/privacy" className="underline">
          privacy policy
        </Link>
        .
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        Information we collect
      </h2>
      <p>In the last 12 months Faraday Zone may collect:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Identifiers — email, account id, IP address</li>
        <li>Commercial information — Faraday Zone cart and pre-order records</li>
        <li>
          Internet activity — pages requested on faradayzone.com, as shown in
          hosting logs
        </li>
        <li>Inferences — none beyond your October vote and cart contents</li>
      </ul>
      <p>
        We do not collect Social Security numbers, precise geolocation, or
        biometric data. Payment cards are entered on Shopify checkout.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        Sale and sharing
      </h2>
      <p>
        Faraday Zone does not sell personal information. Faraday Zone does not
        share personal information for cross-context behavioral advertising.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        Your California rights
      </h2>
      <p>
        You may ask Faraday Zone to know, correct, or delete personal
        information, and to not discriminate for exercising those rights. Email{" "}
        <a className="underline" href={`mailto:${vendor.email}?subject=California%20privacy%20request`}>
          {vendor.email}
        </a>
        . Details:{" "}
        <Link href="/legal/privacy-rights" className="underline">
          Privacy rights request
        </Link>
        .
      </p>
      <p>
        You may use an authorized agent. Faraday Zone will still need to confirm
        the request.
      </p>
    </LegalPage>
  );
}
