import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { ShareButton } from "@/components/ShareButton";
import { productOfTheMonth } from "@/lib/campaign";
import { refundPolicy, shipPromise, vendor } from "@/lib/legal";
import { launchShare } from "@/lib/share";

const preOrder = productOfTheMonth.preOrder;

export function PreOrderCard({
  href,
  cta = preOrder.cta,
  sharePath = "/",
  variantId = null,
  availableForSale = false,
}: {
  href: string;
  cta?: string;
  sharePath?: string;
  variantId?: string | null;
  availableForSale?: boolean;
}) {
  const share = launchShare(sharePath);
  return (
    <aside
      id="pre-order"
      className="border border-neutral-200 bg-white p-6 sm:p-8"
    >
      <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
        {preOrder.badge}
      </p>
      <p className="mt-3 text-4xl font-semibold tracking-tight">
        {preOrder.priceLabel}
      </p>
      <p className="mt-2 text-sm leading-6 text-neutral-600">{preOrder.tagline}</p>
      <p className="mt-4 text-sm uppercase tracking-[0.2em] text-neutral-500">
        {shipPromise.kicker}
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        {shipPromise.headline}
      </p>
      <p className="mt-2 text-sm leading-6 text-neutral-600">
        {shipPromise.schedule}
      </p>

      <ol className="mt-8 space-y-5 border-t border-neutral-200 pt-6">
        {preOrder.steps.map((step, index) => (
          <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-3">
            <span className="text-sm tabular-nums text-neutral-400">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="text-sm font-medium">{step.title}</p>
              <p className="mt-1 text-sm leading-6 text-neutral-600">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      {variantId ? (
        <div className="mt-8">
          <AddToCartButton
            variantId={variantId}
            availableForSale={availableForSale}
            label={cta}
          />
        </div>
      ) : (
        <Link
          href={href}
          className="mt-8 inline-flex h-12 w-full items-center justify-center bg-header px-4 text-sm font-medium text-header-foreground"
        >
          {cta}
        </Link>
      )}
      <Link
        href="/sign-up"
        className="mt-3 inline-flex h-12 w-full items-center justify-center border border-neutral-200 px-4 text-sm"
      >
        {preOrder.signUpCta}
      </Link>
      <div className="mt-3">
        <ShareButton
          title={share.title}
          text={share.text}
          path={share.path}
          label="Share this launch"
        />
      </div>

      <p className="mt-4 text-sm leading-6 text-neutral-500">
        {preOrder.checkoutNote}
      </p>
      <p className="mt-3 text-sm leading-6 text-neutral-500">
        {refundPolicy.summary}{" "}
        <Link href="/legal/pre-order" className="underline">
          Pre-order terms
        </Link>
        . Sold by {vendor.legalName}, an Ohio LLC, d/b/a {vendor.brand}.
      </p>
    </aside>
  );
}
