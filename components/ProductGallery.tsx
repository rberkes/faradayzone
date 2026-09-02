import Image from "next/image";

type ProductGalleryProps = {
  alt: string;
  images: string[];
  slots: readonly string[];
};

export function ProductGallery({ alt, images, slots }: ProductGalleryProps) {
  if (images.length > 0) {
    return (
      <div className="grid gap-3">
        {images.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt={index === 0 ? alt : `${alt} — ${index + 1}`}
            width={1200}
            height={1200}
            className="aspect-square w-full bg-neutral-50 object-contain"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={index === 0}
            unoptimized={src.startsWith("http")}
          />
        ))}
      </div>
    );
  }

  const [hero = "Photo", ...rest] = slots;

  return (
    <div className="grid gap-3">
      <div className="flex aspect-square w-full flex-col items-center justify-center border border-neutral-200 bg-neutral-50 px-6 text-center">
        <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">
          {hero}
        </p>
        <p className="mt-3 max-w-xs text-sm text-neutral-500">
          Photo coming. Upload from the photo desk when you have them.
        </p>
      </div>
      {rest.length > 0 ? (
        <div className="grid grid-cols-2 gap-3">
          {rest.map((label) => (
            <div
              key={label}
              className="flex aspect-square w-full flex-col items-center justify-center border border-neutral-200 bg-neutral-50 px-4 text-center"
            >
              <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">
                {label}
              </p>
              <p className="mt-2 text-sm text-neutral-500">Photo coming</p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
