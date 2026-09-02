import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HoodieLook } from "@/components/HoodieLook";
import { LaunchUpdates } from "@/components/LaunchUpdates";
import { NextMonthVote } from "@/components/NextMonthVote";
import { PartnerShopGrid } from "@/components/PartnerShopGrid";
import { PreOrderCard } from "@/components/PreOrderCard";
import { productOfTheMonth } from "@/lib/campaign";
import { isNextMonthSlug, nextMonthProducts } from "@/lib/next-month";
import { getLaunchVariant } from "@/lib/launch-variant";
import { listProductImages } from "@/lib/product-images";
import { launchOgImage, launchShare, voteShare } from "@/lib/share";
import { getVoteBoard } from "@/lib/votes";

const product = productOfTheMonth.product;
const preOrder = productOfTheMonth.preOrder;
const story = productOfTheMonth.story;

type HomeProps = {
  searchParams: Promise<{ pick?: string }>;
};

function pickFromParams(value?: string) {
  return value && isNextMonthSlug(value) ? value : null;
}

export async function generateMetadata({
  searchParams,
}: HomeProps): Promise<Metadata> {
  const { pick: rawPick } = await searchParams;
  const pick = pickFromParams(rawPick);
  const voted = pick
    ? nextMonthProducts.find((item) => item.slug === pick)
    : null;
  const share = voted
    ? voteShare(voted.name, voted.slug)
    : launchShare();

  return {
    title: voted ? `Vote ${voted.name}` : `${product.name} | Faraday Zone`,
    description: share.text,
    openGraph: {
      title: share.title,
      description: share.text,
      url: share.path,
      images: [
        {
          url: launchOgImage,
          width: 1024,
          height: 1536,
          alt: voted?.name ?? product.name,
        },
      ],
    },
  };
}

export default async function Home({ searchParams }: HomeProps) {
  const { pick: rawPick } = await searchParams;
  const highlightedSlug = pickFromParams(rawPick);
  const { userId } = await auth();
  const [hero, voteImages, board, variant] = await Promise.all([
    listProductImages(product.slug).then((images) => images[0] ?? null),
    Promise.all(
      nextMonthProducts.map(async (item) => ({
        ...item,
        image: (await listProductImages(item.slug))[0] ?? null,
      })),
    ),
    getVoteBoard(userId),
    getLaunchVariant(),
  ]);

  return (
    <main className="flex-1 bg-white text-black">
      <section id="wallet">
        {hero ? (
          <div className="bg-neutral-50">
            <Image
              src={hero}
              alt={product.name}
              width={1024}
              height={1536}
              className="mx-auto h-auto w-full max-w-xl object-contain"
              sizes="(max-width: 1152px) 100vw, 1152px"
              priority
              unoptimized={hero.startsWith("http")}
            />
          </div>
        ) : (
          <div className="flex min-h-[40vh] items-center justify-center bg-neutral-50 text-sm uppercase tracking-[0.18em] text-neutral-500">
            Photo coming
          </div>
        )}

        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16 lg:py-16">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
              {productOfTheMonth.month} · {productOfTheMonth.launchLabel}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-neutral-700">
              {story.lede}
            </p>

            <ul className="mt-8 space-y-2 text-sm leading-6 text-neutral-700">
              {preOrder.included.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-header" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-10 text-sm text-neutral-500">
              {productOfTheMonth.nextNote}{" "}
              <Link href={product.path} className="underline">
                Wallet product page
              </Link>
              .
            </p>
          </div>

          <PreOrderCard
            href={`${product.path}#pre-order`}
            variantId={variant?.id ?? null}
            availableForSale={Boolean(variant?.availableForSale)}
          />
        </div>
      </section>

      <section
        id="story"
        className="border-t border-neutral-200 bg-neutral-50"
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            This launch
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            {story.headline}
          </h2>
          <ul className="mt-8 max-w-2xl space-y-3 text-base leading-7 text-neutral-700">
            {story.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-header" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="updates" className="border-t border-neutral-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            Updates
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Faraday Zone log
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-600">
            Same posts we email every Monday. Sign in to read them on your
            account too.
          </p>
          <LaunchUpdates />
        </div>
      </section>

      <HoodieLook />

      <NextMonthVote
        board={board}
        cards={voteImages}
        signedIn={Boolean(userId)}
        highlightedSlug={highlightedSlug}
      />

      <section id="shop" className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            Also shop
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight">
            Faraday products from other makers
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-600">
            Those check out on the maker’s site. Not this Faraday wallet.
          </p>
          <PartnerShopGrid />
          <p className="mt-8">
            <Link href="/shop" className="text-sm underline">
              Full shop
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
