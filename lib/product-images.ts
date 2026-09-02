import { list } from "@vercel/blob";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { dyneemaFaradayTravelPouch } from "@/lib/dyneema-faraday-travel-pouch";
import { womensFaradayHoodie } from "@/lib/womens-faraday-hoodie";

const IMAGE_EXT = /\.(avif|gif|jpe?g|png|webp)$/i;

export function productPhotoPrefix(slug: string) {
  return `products/${slug}/`;
}

async function listLocalProductImages(slug: string): Promise<string[]> {
  const dir = path.join(process.cwd(), "public", "products", slug);

  try {
    const files = await readdir(dir);
    return files
      .filter((file) => IMAGE_EXT.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => `/products/${slug}/${file}`);
  } catch {
    return [];
  }
}

async function listBlobProductImages(slug: string): Promise<string[]> {
  if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID) {
    return [];
  }

  try {
    const { blobs } = await list({ prefix: productPhotoPrefix(slug) });
    return blobs
      .filter((blob) => IMAGE_EXT.test(blob.pathname))
      .sort((a, b) =>
        a.pathname.localeCompare(b.pathname, undefined, { numeric: true }),
      )
      .map((blob) => blob.url);
  } catch {
    return [];
  }
}

export async function listProductImages(slug: string): Promise<string[]> {
  const [local, remote] = await Promise.all([
    listLocalProductImages(slug),
    listBlobProductImages(slug),
  ]);
  return [...local, ...remote];
}

export async function hoodieHeroImage() {
  const images = await listProductImages(womensFaradayHoodie.slug);
  return images[0] ?? null;
}

export function isLaunchBlobUrl(url: string) {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.endsWith(".public.blob.vercel-storage.com")) {
      return false;
    }
    return (
      parsed.pathname.includes(`/${dyneemaFaradayTravelPouch.photoPrefix}`) ||
      parsed.pathname.includes(`/${womensFaradayHoodie.photoPrefix}`)
    );
  } catch {
    return false;
  }
}
