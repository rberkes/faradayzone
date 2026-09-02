import type { Metadata } from "next";
import { PhotoDesk } from "@/components/PhotoDesk";
import { isPhotoAuthed, photoAuthConfigured } from "@/lib/photo-auth";
import { listProductImages } from "@/lib/product-images";
import { dyneemaFaradayTravelPouch } from "@/lib/dyneema-faraday-travel-pouch";
import { loginPhotos } from "@/app/internal/photos/actions";

export const metadata: Metadata = {
  title: "Photo desk",
  robots: { index: false, follow: false },
};

export default async function PhotosPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const configured = photoAuthConfigured();
  const authed = await isPhotoAuthed();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 bg-white px-4 py-12 text-black sm:px-6">
      <p className="text-sm uppercase tracking-[0.18em]">Internal</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Photo desk</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-700">
        Upload Dyneema Faraday Travel Pouch photos from this computer or
        another one. They appear on the homepage and product page.
      </p>

      {!configured ? (
        <p className="mt-8 max-w-xl text-sm leading-6 text-neutral-700">
          Set PHOTO_UPLOAD_SECRET on the Vercel project (preview and
          development), at least 8 characters, then pull env locally.
        </p>
      ) : authed ? (
        <div className="mt-8">
          <PhotoDesk
            images={await listProductImages(dyneemaFaradayTravelPouch.slug)}
          />
        </div>
      ) : (
        <form action={loginPhotos} className="mt-8 max-w-sm space-y-4">
          <label className="block text-sm">
            Password
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="mt-2 block w-full border border-neutral-300 px-3 py-2"
            />
          </label>
          {error ? (
            <p className="text-sm text-neutral-700">Wrong password.</p>
          ) : null}
          <button
            type="submit"
            className="inline-flex h-8 items-center justify-center rounded-lg bg-black px-3 text-sm font-medium text-white"
          >
            Open photo desk
          </button>
        </form>
      )}
    </main>
  );
}
