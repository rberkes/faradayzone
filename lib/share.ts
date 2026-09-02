import { productOfTheMonth } from "@/lib/campaign";
import { shipPromise } from "@/lib/legal";
import { nextMonthPoll } from "@/lib/next-month";

export const launchOgImage =
  "/products/dyneema-faraday-travel-pouch/00-hero.png";

export function launchShare(path = "/") {
  const product = productOfTheMonth.product;
  return {
    title: `${product.name} · Faraday Zone`,
    text: `${productOfTheMonth.month} Faraday Zone launch: ${product.name}. ${productOfTheMonth.preOrder.priceLabel} pre-order. ${shipPromise.headline}.`,
    path,
  };
}

export function voteShare(name?: string, slug?: string) {
  const path = slug
    ? `/?pick=${encodeURIComponent(slug)}#next-month`
    : "/#next-month";

  if (name && slug) {
    return {
      title: `Vote ${name} · Faraday Zone`,
      text: `Vote for ${name} as Faraday Zone’s October launch.`,
      path,
    };
  }

  return {
    title: `${nextMonthPoll.heading} · Faraday Zone`,
    text: nextMonthPoll.lede,
    path,
  };
}
