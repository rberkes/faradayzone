import Link from "next/link";
import { PreOrderCard } from "@/components/PreOrderCard";
import { ProductGallery } from "@/components/ProductGallery";

type FaradayZoneProduct = {
  slug: string;
  path?: string;
  handle: string;
  kicker: string;
  name: string;
  summary: string;
  priceLabel: string;
  status: string;
  notes: readonly string[];
  who: string;
  specs: readonly { label: string; value: string }[];
  photoSlots: readonly string[];
};

export function FaradayZoneProductPage({
  product,
  images,
  collectionHref,
  collectionLabel,
  variantId = null,
  availableForSale = false,
}: {
  product: FaradayZoneProduct;
  images: string[];
  collectionHref: string;
  collectionLabel: string;
  variantId?: string | null;
  availableForSale?: boolean;
}) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 bg-white px-4 py-12 text-black sm:px-6">
      <p className="mb-6 text-sm text-neutral-500">
        <Link href={collectionHref} className="underline">
          {collectionLabel}
        </Link>
      </p>
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery
          alt={product.name}
          images={images}
          slots={product.photoSlots}
        />

        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.18em]">{product.kicker}</p>
            <h1 className="text-4xl font-semibold tracking-tight">{product.name}</h1>
            <p className="text-base leading-7 text-neutral-700">{product.summary}</p>
          </div>
          <PreOrderCard
            href="/cart"
            sharePath={product.path ?? `/products/${product.slug}`}
            variantId={variantId}
            availableForSale={availableForSale}
          />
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
        </div>
      </section>
    </main>
  );
}
