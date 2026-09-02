import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { hoodieHeroImage } from "@/lib/product-images";
import { womensFaradayHoodie } from "@/lib/womens-faraday-hoodie";

export const metadata: Metadata = {
  title: "Faraday Clothing & EMF Wear",
  description:
    "Wearable Faraday products use conductive fiber in garments instead of a bag. They are sold for EMF reduction and wellness, not for forensic device isolation.",
};

export default async function ClothingShopPage() {
  const hero = await hoodieHeroImage();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 bg-white px-4 py-12 text-black sm:px-6">
      <p className="text-sm uppercase tracking-[0.18em]">Shop</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">
        Faraday Clothing & EMF Wear
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-700">
        Wearable Faraday products use conductive fiber in garments instead of a
        bag. They are sold for EMF reduction and wellness, not for forensic
        device isolation.
      </p>

      <h2 className="mt-12 text-2xl font-semibold tracking-tight">
        Faraday Zone
      </h2>
      <Link
        href={`/products/${womensFaradayHoodie.slug}`}
        className="mt-6 block max-w-xl border border-neutral-200 hover:bg-neutral-50"
      >
        {hero ? (
          <Image
            src={hero}
            alt=""
            width={1200}
            height={1200}
            className="aspect-[4/3] w-full bg-neutral-50 object-contain"
            unoptimized={hero.startsWith("http")}
          />
        ) : null}
        <div className="p-6">
          <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">
            {womensFaradayHoodie.brand}
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight">
            {womensFaradayHoodie.name}
          </h3>
          <p className="mt-2 text-sm leading-6 text-neutral-700">
            {womensFaradayHoodie.summary}
          </p>
          <p className="mt-4 text-sm font-medium">{womensFaradayHoodie.priceLabel}</p>
        </div>
      </Link>
    </main>
  );
}
