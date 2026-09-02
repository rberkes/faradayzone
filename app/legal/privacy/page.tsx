import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { vendor } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Faraday Zone collects, uses, and shares information on faradayzone.com.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p>
        Faraday Zone runs faradayzone.com. This page says what information we
        collect, why we collect it, and who else sees it. Contact{" "}
        <a className="underline" href={`mailto:${vendor.email}`}>
          {vendor.email}
        </a>
        .
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        What we collect
      </h2>
      <p>We collect:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Email and account details when you sign up. Clerk stores the login.
        </li>
        <li>Your October vote, if you vote.</li>
        <li>
          Cart contents. Faraday Zone keeps a cart cookie. Checkout and card
          numbers go through Shopify, not Faraday Zone’s database.
        </li>
        <li>
          Shipping and billing details you enter at checkout, which Shopify
          holds for the order.
        </li>
        <li>
          Messages you send to {vendor.email}.
        </li>
        <li>
          Standard server logs on Vercel, such as IP address and the page you
          requested, used to run and secure the site.
        </li>
      </ul>
      <p>
        We do not run retail stores. We do not collect photos, session
        recordings, or precise location on purpose.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        How we use it
      </h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Create your Faraday Zone account and show the launch log.</li>
        <li>Email the Monday update and order or refund mail.</li>
        <li>Take and fill Faraday Zone pre-orders.</li>
        <li>Count October votes.</li>
        <li>Answer you when you write us.</li>
        <li>Keep the site working and deal with fraud or abuse.</li>
      </ul>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        Who else sees it
      </h2>
      <p>
        Faraday Zone uses other companies to run the site. They see only what
        they need for that job:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Clerk — sign-in and sign-up.</li>
        <li>Neon — account and vote records.</li>
        <li>Shopify — cart and paid checkout.</li>
        <li>Resend — Faraday Zone emails, when that sending is turned on.</li>
        <li>Vercel — hosting.</li>
      </ul>
      <p>
        Partner shop links (Escape Zone, HAVN, SLNT, Mission Darkness) check
        out on those makers’ sites. Their privacy policies apply there.
      </p>
      <p>
        Faraday Zone does not sell personal information. We do not share it for
        cross-context behavioral ads.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        Email
      </h2>
      <p>
        If you create an account, Faraday Zone emails the same launch posts that
        appear on the site. You can unsubscribe from the Monday email and still
        read the log after you sign in. Auth and order emails still go out when
        they are needed. See{" "}
        <Link href="/legal/email" className="underline">
          Email updates
        </Link>
        .
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        Your choices
      </h2>
      <p>
        Email {vendor.email} to ask what we have, to correct it, or to delete
        your account records. See{" "}
        <Link href="/legal/privacy-rights" className="underline">
          Privacy rights request
        </Link>
        . California residents also have{" "}
        <Link href="/legal/california-privacy" className="underline">
          California privacy
        </Link>
        .
      </p>
      <p>
        Cookies are described on the{" "}
        <Link href="/legal/cookies" className="underline">
          Cookie policy
        </Link>
        .
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">Children</h2>
      <p>
        Faraday Zone is not for children under 13. We do not knowingly collect
        their information.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">Changes</h2>
      <p>
        If this policy changes, we post the new date at the top of this page.
      </p>
    </LegalPage>
  );
}
