import { productOfTheMonth } from "@/lib/campaign";
import { isStoreConfigured, shopifyFetch } from "@/lib/shopify";
import { PRODUCT_BY_HANDLE_QUERY } from "@/lib/shopify-queries";
import type { Product, ProductVariant } from "@/lib/shopify-types";

export async function getLaunchVariant(): Promise<ProductVariant | null> {
  if (!isStoreConfigured()) {
    return null;
  }

  try {
    const data = await shopifyFetch<{ product: Product | null }>(
      PRODUCT_BY_HANDLE_QUERY,
      { handle: productOfTheMonth.product.handle },
    );
    return data.product?.variants.nodes[0] ?? null;
  } catch {
    return null;
  }
}
