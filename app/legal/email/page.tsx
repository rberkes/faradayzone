import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { vendor } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Email updates",
  description: "How Faraday Zone uses email for launch updates and orders.",
};

export default function EmailUpdatesPage() {
  return (
    <LegalPage title="Email updates">
      <p>
        Faraday Zone does not send SMS. This page is for email.
      </p>
      <p>If you create an account, Faraday Zone may email you:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Sign-in and security mail from Clerk</li>
        <li>A welcome note and the Monday launch log</li>
        <li>Order, delay, and refund mail for Faraday Zone pre-orders</li>
      </ul>
      <p>
        The Monday email is the same post as the Faraday Zone log. It is not a
        marketing blast. You can unsubscribe from that weekly email and still
        read updates after you sign in.
      </p>
      <p>
        Faraday Zone does not sell your email. See the{" "}
        <Link href="/legal/privacy" className="underline">
          privacy policy
        </Link>
        .
      </p>
      <p>
        Questions:{" "}
        <a className="underline" href={`mailto:${vendor.email}`}>
          {vendor.email}
        </a>
        .
      </p>
    </LegalPage>
  );
}
