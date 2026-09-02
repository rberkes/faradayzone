import Image from "next/image";
import Link from "next/link";
import { womensFaradayHoodie } from "@/lib/womens-faraday-hoodie";

const prefix = `/products/${womensFaradayHoodie.slug}`;

const colors = [
  {
    src: `${prefix}/01-olive.jpg`,
    name: "Olive",
    width: 819,
    height: 1024,
  },
  {
    src: `${prefix}/02-charcoal.jpg`,
    name: "Charcoal",
    width: 819,
    height: 1024,
  },
  {
    src: `${prefix}/03-blush.jpg`,
    name: "Blush",
    width: 819,
    height: 1024,
  },
] as const;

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

        <figure className="mt-10 bg-neutral-50">
          <Image
            src={`${prefix}/00-colors.jpg`}
            alt={`${product.name} in blush, olive, and charcoal`}
            width={1024}
            height={768}
            className="h-auto w-full object-contain"
            sizes="(max-width: 1152px) 100vw, 1152px"
          />
        </figure>

        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {colors.map((color) => (
            <li key={color.name}>
              <figure className="bg-neutral-50">
                <Image
                  src={color.src}
                  alt={`${product.name} in ${color.name.toLowerCase()}`}
                  width={color.width}
                  height={color.height}
                  className="h-auto w-full object-contain"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <figcaption className="px-1 py-3 text-sm text-neutral-600">
                  {color.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <figure className="mt-4 bg-neutral-50">
          <Image
            src={`${prefix}/04-lifestyle.jpg`}
            alt={`${product.name} worn in blush, olive, and charcoal`}
            width={1024}
            height={682}
            className="h-auto w-full object-contain"
            sizes="(max-width: 1152px) 100vw, 1152px"
          />
        </figure>

        <p className="mt-8 text-sm text-neutral-500">
          <Link href={`/products/${product.slug}`} className="underline">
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
