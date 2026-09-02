import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Men’s",
  description: "Faraday Zone men’s line. Travel pouches first.",
};

export default function MensShopPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 bg-white px-4 py-12 text-black sm:px-6">
      <p className="text-sm uppercase tracking-[0.18em]">Shop</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Men’s</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-700">
        Faraday Zone men’s products. Travel is first.
      </p>
      <p className="mt-8">
        <Link href="/shop/mens/travel" className="text-xl font-semibold underline">
          Men’s travel
        </Link>
      </p>
    </main>
  );
}
