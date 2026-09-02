import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { refundPolicy } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Refunds",
  description: "Faraday Zone refund policy for pre-orders.",
};

export default function RefundsPage() {
  return (
    <LegalPage title="Refunds">
      <p>{refundPolicy.summary}</p>
      <p>{refundPolicy.how}</p>
      <p>
        <Link href="/legal/pre-order" className="underline">
          Pre-order terms
        </Link>
      </p>
    </LegalPage>
  );
}
