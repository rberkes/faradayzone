import type { Metadata } from "next";
import Link from "next/link";
import { CartLineItem } from "@/app/cart/cart-line-item";
import { getCart } from "@/lib/cart-actions";
import { productOfTheMonth } from "@/lib/campaign";
import { refundPolicy, shipPromise, vendor } from "@/lib/legal";
import { formatMoney } from "@/lib/money";
import { isStoreConfigured } from "@/lib/shopify";

export const metadata: Metadata = {
  title: "Cart",
  description:
    "Faraday Zone cart for Faraday Zone pre-orders. Partner products check out on the maker’s site.",
};

export default async function CartPage() {
  const product = productOfTheMonth.product;
  const configured = isStoreConfigured();
  const cart = configured ? await getCart() : null;
  const empty = !cart || cart.lines.nodes.length === 0;

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 bg-white px-4 py-12 text-black sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Cart</h1>
      <p className="mt-4 text-base leading-7 text-neutral-700">
        Faraday Zone pre-orders check out here. Pay now. Estimated delivery{" "}
        {shipPromise.headline}. Other makers check out on their own sites.
      </p>

      {!configured ? (
        <p className="mt-8 border border-neutral-200 p-6 text-sm leading-6 text-neutral-700">
          This cart is not connected yet.
        </p>
      ) : null}

      {configured && empty ? (
        <p className="mt-8 text-base leading-7 text-neutral-700">
          Your cart is empty.{" "}
          <Link href={`/products/${product.slug}#pre-order`} className="underline">
            {product.name}
          </Link>
        </p>
      ) : null}

      {cart && !empty ? (
        <>
          <ul className="mt-8 border-t border-neutral-200">
            {cart.lines.nodes.map((line) => (
              <CartLineItem key={line.id} line={line} />
            ))}
          </ul>
          <p className="mt-8 text-lg font-semibold">
            Subtotal {formatMoney(cart.cost.subtotalAmount)}
          </p>
          <a
            href={cart.checkoutUrl}
            className="mt-6 inline-flex h-12 w-full items-center justify-center bg-header px-4 text-sm font-medium text-header-foreground sm:w-auto"
          >
            Pay now
          </a>
        </>
      ) : null}

      <p className="mt-8">
        <Link href="/sign-up" className="text-sm underline">
          Create account for updates
        </Link>
      </p>
      <p className="mt-6 text-sm leading-6 text-neutral-500">
        {refundPolicy.summary} Sold by {vendor.legalName}, an Ohio LLC, d/b/a{" "}
        {vendor.brand}.
      </p>
    </main>
  );
}
