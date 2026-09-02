import Link from "next/link";
import { HoodiePhotos } from "@/components/HoodiePhotos";
import { womensFaradayHoodie } from "@/lib/womens-faraday-hoodie";

export function HoodieLook() {
  const product = womensFaradayHoodie;

  return (
    <section id="hoodie" className="border-t border-neutral-200 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
          October look
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          {product.name}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-600">
          Slim sculpted fit, zip pockets, thumbhole cuffs. Olive, charcoal, and
          blush. Apparel, not a bag. Vote it as the October Faraday Zone launch.
        </p>
        <div className="mt-10">
          <HoodiePhotos />
        </div>
        <p className="mt-8 text-sm text-neutral-500">
          <Link href={product.path} className="underline">
            Jacket page
          </Link>
          {" · "}
          <Link href="/#next-month" className="underline">
            Vote for October
          </Link>
        </p>
      </div>
    </section>
  );
}
