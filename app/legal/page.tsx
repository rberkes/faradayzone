import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Legal",
  description: "Faraday Zone privacy, terms, cookies, and pre-order pages.",
};

export default function LegalIndexPage() {
  return (
    <LegalPage title="Legal">
      <p>
        These pages cover Faraday Zone on faradayzone.com. Use the list on the
        left, or the Legal column in the footer.
      </p>
    </LegalPage>
  );
}
