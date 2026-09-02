import type { Metadata } from "next";
import { ProductGallery } from "@/components/ProductGallery";
import { listProductImages } from "@/lib/product-images";
import { womensFaradayHoodie as product } from "@/lib/womens-faraday-hoodie";

export const metadata: Metadata = {
  title: product.name,
  description: product.summary,
};

export default async function WomensFaradayHoodiePage() {
  const images = await listProductImages(product.slug);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 bg-white px-4 py-12 text-black sm:px-6">
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery
          alt={product.name}
          images={images}
          slots={product.photoSlots}
        />

        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.18em]">{product.kicker}</p>
          <h1 className="text-4xl font-semibold tracking-tight">{product.name}</h1>
          <p className="text-base leading-7 text-neutral-700">{product.summary}</p>
          <div className="space-y-5">
            <p className="text-2xl font-medium">{product.priceLabel}</p>
            <p className="text-sm leading-6 text-neutral-600">{product.status}</p>
            <button
              type="button"
              disabled
              className="inline-flex h-8 w-full items-center justify-center rounded-lg bg-black px-2.5 text-sm font-medium text-white disabled:opacity-50"
            >
              Pre-order
            </button>
            <p className="text-sm text-neutral-600">
              Vote this jacket as the October Faraday Zone launch. Paid
              pre-order opens when that run is ready.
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
            be listed here after a unit is tested. See the lab method when that
            page is in this tree.
          </p>
        </div>
      </section>
    </main>
  );
}
