import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { vendor } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy rights request",
  description: "Ask Faraday Zone about, correct, or delete your information.",
};

export default function PrivacyRightsPage() {
  return (
    <LegalPage title="Privacy rights request">
      <p>
        Email{" "}
        <a className="underline" href={`mailto:${vendor.email}?subject=Privacy%20rights%20request`}>
          {vendor.email}
        </a>{" "}
        with the subject “Privacy rights request.” Say what you want:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>What information Faraday Zone has about you</li>
        <li>A correction</li>
        <li>Deletion of your Faraday Zone account records</li>
        <li>To stop Monday update emails (you can also use the unsubscribe link)</li>
      </ul>
      <p>
        Use the email on your Faraday Zone account so we can match the request.
        Faraday Zone will answer by email. We may need to confirm it is you.
      </p>
      <p>
        This is not a store credit form. Refunds for Faraday Zone pre-orders are
        on the{" "}
        <Link href="/legal/refunds" className="underline">
          refunds
        </Link>{" "}
        page.
      </p>
      <p>
        California residents: also see{" "}
        <Link href="/legal/california-privacy" className="underline">
          California privacy
        </Link>
        .
      </p>
    </LegalPage>
  );
}
