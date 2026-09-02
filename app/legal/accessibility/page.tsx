import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { vendor } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Faraday Zone accessibility notes for faradayzone.com.",
};

export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility">
      <p>
        Faraday Zone wants faradayzone.com to work for people who use
        keyboards, screen readers, and other assistive tools. The site is still
        being built. If a page blocks you, write{" "}
        <a className="underline" href={`mailto:${vendor.email}`}>
          {vendor.email}
        </a>{" "}
        with the URL and what went wrong. We will try to fix it.
      </p>
    </LegalPage>
  );
}
