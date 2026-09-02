import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { vendor } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "Cookies Faraday Zone uses on faradayzone.com.",
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie policy">
      <p>
        Faraday Zone uses a small number of cookies so the site can sign you in
        and keep a cart. This page lists them. The{" "}
        <Link href="/legal/privacy" className="underline">
          privacy policy
        </Link>{" "}
        covers the rest of our information use.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        Cookies we set
      </h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <span className="font-medium">cartId</span> — Faraday Zone cart. Set
          when you add a Faraday Zone product. Lasts about seven days.
        </li>
        <li>
          Clerk cookies — sign-in session after you create an account or log in.
        </li>
        <li>
          <span className="font-medium">fz_photos</span> — staff photo desk
          only. Faraday Zone customers do not get this cookie.
        </li>
      </ul>
      <p>
        Faraday Zone does not currently set advertising or analytics cookies of
        its own. Shopify checkout may set cookies on Shopify’s domain when you
        pay. Clerk and Shopify have their own policies.
      </p>

      <h2 className="pt-4 text-2xl font-semibold tracking-tight">
        Your choices
      </h2>
      <p>
        You can block or delete cookies in your browser. If you block Clerk
        cookies, you cannot stay signed in. If you block the cart cookie, the
        bag will not remember what you added.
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
