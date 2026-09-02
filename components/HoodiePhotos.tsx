import Image from "next/image";
import { hoodieLookPhotos, womensFaradayHoodie } from "@/lib/womens-faraday-hoodie";

export function HoodiePhotos() {
  const product = womensFaradayHoodie;
  const { lineup, colors, lifestyle } = hoodieLookPhotos;

  return (
    <div className="grid gap-4">
      <figure className="bg-neutral-50">
        <Image
          src={lineup.src}
          alt={lineup.alt}
          width={lineup.width}
          height={lineup.height}
          className="h-auto w-full object-contain"
          sizes="(max-width: 1024px) 100vw, 60vw"
          priority
        />
      </figure>
      <ul className="grid gap-4 sm:grid-cols-3">
        {colors.map((color) => (
          <li key={color.name}>
            <figure className="bg-neutral-50">
              <Image
                src={color.src}
                alt={`${product.name} in ${color.name.toLowerCase()}`}
                width={color.width}
                height={color.height}
                className="h-auto w-full object-contain"
                sizes="(max-width: 640px) 100vw, 20vw"
              />
              <figcaption className="px-1 py-3 text-sm text-neutral-600">
                {color.name}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <figure className="bg-neutral-50">
        <Image
          src={lifestyle.src}
          alt={lifestyle.alt}
          width={lifestyle.width}
          height={lifestyle.height}
          className="h-auto w-full object-contain"
          sizes="(max-width: 1024px) 100vw, 60vw"
        />
      </figure>
    </div>
  );
}
