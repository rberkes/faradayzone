import type { Metadata } from "next";
import { PartnerShopGrid } from "@/components/PartnerShopGrid";
import { partnerShop } from "@/lib/partners";

export const metadata: Metadata = {
  title: "Faraday bags",
  description:
    "Faraday bags from SLNT, Mission Darkness, Escape Zone, and other makers. Faraday Zone is a lead, not a single-brand bag shop.",
};

export default function ShopBagsPage() {
  const bags = partnerShop.filter((listing) =>
    listing.kind.toLowerCase().includes("bag"),
  );

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 bg-white px-4 py-12 text-black sm:px-6">
      <p className="text-sm uppercase tracking-[0.18em]">Shop</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">
        Faraday bags
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-700">
        Bags check out on the maker’s site. Faraday Zone clothing pre-orders
        check out here.
      </p>
      <PartnerShopGrid listings={bags} />
    </main>
  );
}
