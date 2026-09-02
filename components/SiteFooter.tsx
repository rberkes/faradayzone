import Link from "next/link";
import { makerNav, shopNav } from "@/lib/nav";
import { refundPolicy, vendor } from "@/lib/legal";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-neutral-200 bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 text-sm text-black sm:px-6 lg:grid-cols-4">
        <div>
          <p className="font-semibold">{vendor.legalName}</p>
          <p className="mt-1 text-neutral-600">
            An Ohio LLC, doing business as {vendor.brand}
          </p>
          <p className="mt-2 leading-6">{vendor.streetAddress}</p>
          <p className="mt-2">
            <a className="underline" href={`mailto:${vendor.email}`}>
              {vendor.email}
            </a>
          </p>
        </div>
        <nav aria-label="Shop" className="flex flex-col gap-2">
          <p className="font-semibold">Shop</p>
          {shopNav.map((item) => (
            <Link key={item.href} href={item.href} className="underline">
              {item.label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Other makers" className="flex flex-col gap-2">
          <p className="font-semibold">Other makers</p>
          {makerNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <nav aria-label="Pre-order" className="flex flex-col gap-2">
          <p className="font-semibold">Pre-order</p>
          <Link href="/legal/pre-order" className="underline">
            Pre-order terms
          </Link>
          <Link href="/legal/refunds" className="underline">
            Refunds
          </Link>
          <Link href="/account" className="underline">
            Updates
          </Link>
          <Link href="/#next-month" className="underline">
            Vote October
          </Link>
          <p className="mt-2 leading-6 text-neutral-600">{refundPolicy.summary}</p>
        </nav>
      </div>
    </footer>
  );
}
