import type { Metadata } from "next";
import Link from "next/link";
import { HoodiePhotos } from "@/components/HoodiePhotos";
import { hoodieLookPhotos, womensFaradayHoodie as product } from "@/lib/womens-faraday-hoodie";

export const metadata: Metadata = {
  title: product.name,
  description: product.summary,
  openGraph: {
    title: product.name,
    description: product.summary,
    url: product.path,
    images: [
      {
        url: hoodieLookPhotos.lineup.src,
        width: hoodieLookPhotos.lineup.width,
        height: hoodieLookPhotos.lineup.height,
        alt: hoodieLookPhotos.lineup.alt,
      },
    ],
  },
};

export default function WomensFaradayHoodiePage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 bg-white px-4 py-12 text-black sm:px-6">
      <p className="mb-8 text-sm text-neutral-500">
        <Link href="/shop/clothing" className="underline">
          Women’s clothing
        </Link>
      </p>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <HoodiePhotos />

        <div className="space-y-6 lg:sticky lg:top-20">
          <p className="text-sm uppercase tracking-[0.18em]">{product.kicker}</p>
          <h1 className="text-4xl font-semibold tracking-tight">{product.name}</h1>
          <p className="text-base leading-7 text-neutral-700">{product.summary}</p>
          <p className="text-sm leading-6 text-neutral-600">
            Slim sculpted fit, zip pockets, thumbhole cuffs. Olive, charcoal,
            and blush.
          </p>
          <div className="space-y-5 border-t border-neutral-200 pt-6">
            <p className="text-2xl font-medium">{product.priceLabel}</p>
            <p className="text-sm leading-6 text-neutral-600">{product.status}</p>
            <Link
              href="/#next-month"
              className="inline-flex h-11 w-full items-center justify-center bg-header px-4 text-sm font-medium text-header-foreground"
            >
              Vote this jacket for October
            </Link>
            <p className="text-sm text-neutral-600">
              Paid pre-order opens when this is the Faraday Zone launch.
            </p>
          </div>
        </div>
      </div>

      <section className="mt-16 max-w-3xl space-y-8">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Faraday Zone notes
          </h2>
          <div className="mt-4 space-y-4 text-base leading-7">
            {product.notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
            <p>Who it is for. {product.who}</p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Specs</h2>
          <dl className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]"
              >
                <dt className="text-sm text-neutral-500">{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-6 text-neutral-600">
            Maker claim (not a Faraday Zone lab score). Fabric attenuation will
            be listed here after a unit is tested.
          </p>
        </div>
      </section>
    </main>
  );
}
