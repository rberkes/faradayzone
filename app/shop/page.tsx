import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PartnerShopGrid } from "@/components/PartnerShopGrid";
import { productOfTheMonth } from "@/lib/campaign";
import { listProductImages } from "@/lib/product-images";
import { womensFaradayHoodie } from "@/lib/womens-faraday-hoodie";

const launch = productOfTheMonth.product;

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Faraday Zone launches, plus Faraday products from Escape Zone, HAVN, SLNT, Mission Darkness, and other makers.",
};

export default async function ShopPage() {
  const [launchHero, hoodieHero] = await Promise.all([
    listProductImages(launch.slug),
    listProductImages(womensFaradayHoodie.slug),
  ]);
  const launchPhoto = launchHero[0] ?? null;
  const hoodiePhoto = hoodieHero[0] ?? null;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 bg-white px-4 py-12 text-black sm:px-6">
      <p className="text-sm uppercase tracking-[0.18em]">Shop</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">
        Faraday Zone shop
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-700">
        Faraday Zone products check out here. Everything else goes to the
        maker. We are not a single-brand store.
      </p>

      <h2 className="mt-12 text-2xl font-semibold tracking-tight">
        Faraday Zone
      </h2>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Link
          href={launch.path}
          className="border border-neutral-200 hover:bg-neutral-50"
        >
          {launchPhoto ? (
            <Image
              src={launchPhoto}
              alt=""
              width={800}
              height={800}
              className="aspect-square w-full object-cover"
              unoptimized={launchPhoto.startsWith("http")}
            />
          ) : (
            <div className="flex aspect-square items-center justify-center bg-neutral-50 text-center text-sm uppercase tracking-[0.18em] text-neutral-500">
              Photo coming
            </div>
          )}
          <div className="space-y-3 p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">
              {productOfTheMonth.launchLabel} · Men’s travel
            </p>
            <h3 className="text-xl font-semibold tracking-tight">{launch.name}</h3>
            <p className="text-sm leading-6 text-neutral-700">{launch.summary}</p>
            <p className="text-sm font-medium">{launch.priceLabel}</p>
          </div>
        </Link>
        <Link
          href={`/products/${womensFaradayHoodie.slug}`}
          className="border border-neutral-200 hover:bg-neutral-50"
        >
          {hoodiePhoto ? (
            <Image
              src={hoodiePhoto}
              alt=""
              width={800}
              height={800}
              className="aspect-[4/3] w-full bg-neutral-50 object-contain"
              unoptimized={hoodiePhoto.startsWith("http")}
            />
          ) : (
            <div className="flex aspect-square items-center justify-center bg-neutral-50 text-center text-sm uppercase tracking-[0.18em] text-neutral-500">
              Photo coming
            </div>
          )}
          <div className="space-y-3 p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">
              Next · Women’s
            </p>
            <h3 className="text-xl font-semibold tracking-tight">
              {womensFaradayHoodie.name}
            </h3>
            <p className="text-sm leading-6 text-neutral-700">
              {womensFaradayHoodie.summary}
            </p>
            <p className="text-sm font-medium">{womensFaradayHoodie.priceLabel}</p>
          </div>
        </Link>
      </div>

      <h2 className="mt-16 text-2xl font-semibold tracking-tight">
        Other makers
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-7 text-neutral-700">
        Shop these on the maker’s site. Faraday Zone sends the lead.
      </p>
      <PartnerShopGrid />
    </main>
  );
}
