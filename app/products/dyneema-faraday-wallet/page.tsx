import type { Metadata } from "next";
import { FaradayZoneProductPage } from "@/components/FaradayZoneProductPage";
import { dyneemaFaradayTravelPouch as product } from "@/lib/dyneema-faraday-travel-pouch";
import { getLaunchVariant } from "@/lib/launch-variant";
import { listProductImages } from "@/lib/product-images";
import { launchOgImage, launchShare } from "@/lib/share";

const share = launchShare(product.path);

export const metadata: Metadata = {
  title: product.name,
  description: product.summary,
  openGraph: {
    title: share.title,
    description: share.text,
    url: share.path,
    images: [
      {
        url: launchOgImage,
          width: 1024,
          height: 1536,
        alt: product.name,
      },
    ],
  },
};

export default async function DyneemaFaradayWalletPage() {
  const [images, variant] = await Promise.all([
    listProductImages(product.slug),
    getLaunchVariant(),
  ]);

  return (
    <FaradayZoneProductPage
      product={product}
      images={images}
      collectionHref="/shop/mens/travel"
      collectionLabel="Men’s travel"
      variantId={variant?.id ?? null}
      availableForSale={Boolean(variant?.availableForSale)}
    />
  );
}
