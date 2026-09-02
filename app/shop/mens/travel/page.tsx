import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { dyneemaFaradayTravelPouch } from "@/lib/dyneema-faraday-travel-pouch";
import { listProductImages } from "@/lib/product-images";

export const metadata: Metadata = {
  title: "Men’s travel",
  description:
    "Faraday Zone men’s travel: Dyneema Faraday Wallet for cards, cash, and crypto hardware wallets.",
};

export default async function MensTravelPage() {
  const product = dyneemaFaradayTravelPouch;
  const hero = (await listProductImages(product.slug))[0] ?? null;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 bg-white px-4 py-12 text-black sm:px-6">
      <p className="text-sm uppercase tracking-[0.18em]">Shop</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Men’s travel</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-700">
        Faraday Zone travel pouches and wallets. Not a maker’s bag shop.
      </p>

      <Link
        href={product.path}
        className="mt-10 grid max-w-3xl gap-6 border border-neutral-200 hover:bg-neutral-50 lg:grid-cols-2"
      >
        {hero ? (
          <Image
            src={hero}
            alt=""
            width={800}
            height={800}
            className="aspect-square w-full bg-neutral-50 object-contain"
            unoptimized={hero.startsWith("http")}
          />
        ) : (
          <div className="flex aspect-square items-center justify-center bg-neutral-50 text-center text-sm uppercase tracking-[0.18em] text-neutral-500">
            Photo coming
          </div>
        )}
        <div className="space-y-3 p-6">
          <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">
            First launch
          </p>
          <h2 className="text-xl font-semibold tracking-tight">{product.name}</h2>
          <p className="text-sm leading-6 text-neutral-700">{product.summary}</p>
          <p className="text-sm font-medium">{product.priceLabel}</p>
        </div>
      </Link>
    </main>
  );
}
