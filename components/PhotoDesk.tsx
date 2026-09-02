"use client";

import Image from "next/image";
import { upload } from "@vercel/blob/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  deleteProductPhoto,
  logoutPhotos,
  refreshProductPhotos,
} from "@/app/internal/photos/actions";
import { dyneemaFaradayTravelPouch } from "@/lib/dyneema-faraday-travel-pouch";

const prefix = dyneemaFaradayTravelPouch.photoPrefix;

type PhotoDeskProps = {
  images: string[];
};

export function PhotoDesk({ images }: PhotoDeskProps) {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function onFiles(files: FileList | null) {
    if (!files || files.length === 0) {
      return;
    }

    setBusy(true);
    setStatus("");

    try {
      for (const file of Array.from(files)) {
        setStatus(`Uploading ${file.name}…`);
        await upload(`${prefix}${file.name}`, file, {
          access: "public",
          handleUploadUrl: "/api/photos/upload",
        });
      }
      await refreshProductPhotos();
      router.refresh();
      setStatus("Uploaded. They show on the product page.");
    } catch (error) {
      setStatus((error as Error).message || "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  async function onDelete(url: string) {
    setBusy(true);
    setStatus("");
    try {
      await deleteProductPhoto(url);
      router.refresh();
      setStatus("Removed.");
    } catch (error) {
      setStatus((error as Error).message || "Delete failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-neutral-600">
          Photos land on the Dyneema Faraday Travel Pouch page. Use this from
          any computer.
        </p>
        <form action={logoutPhotos}>
          <button type="submit" className="text-sm underline">
            Sign out
          </button>
        </form>
      </div>

      <label
        className="block max-w-xl cursor-pointer border border-dashed border-neutral-300 bg-neutral-50 px-6 py-10 text-center"
        onDragOver={(event) => {
          event.preventDefault();
        }}
        onDrop={(event) => {
          event.preventDefault();
          void onFiles(event.dataTransfer.files);
        }}
      >
        <span className="text-sm uppercase tracking-[0.18em] text-neutral-500">
          Drop photos
        </span>
        <span className="mt-2 block text-sm text-neutral-600">
          JPEG, PNG, WebP, AVIF, or GIF. Up to 20 MB each.
        </span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
          multiple
          disabled={busy}
          className="sr-only"
          onChange={(event) => {
            void onFiles(event.target.files);
            event.target.value = "";
          }}
        />
      </label>

      {status ? <p className="text-sm text-neutral-700">{status}</p> : null}

      {images.length === 0 ? (
        <p className="text-sm text-neutral-600">No photos yet.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((src) => (
            <li key={src} className="border border-neutral-200 p-3">
              <Image
                src={src}
                alt=""
                width={800}
                height={800}
                className="aspect-square w-full object-cover"
                unoptimized={src.startsWith("http")}
              />
              <button
                type="button"
                disabled={busy}
                className="mt-3 text-sm underline disabled:opacity-50"
                onClick={() => void onDelete(src)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
