import Image from "next/image";
import { brandLogo } from "@/lib/brand";

export function BrandLogo({
  className,
  priority = false,
  blend = false,
}: {
  className?: string;
  priority?: boolean;
  blend?: boolean;
}) {
  return (
    <Image
      src={brandLogo.src}
      alt={brandLogo.alt}
      width={brandLogo.width}
      height={brandLogo.height}
      className={[blend ? "mix-blend-screen" : "", className]
        .filter(Boolean)
        .join(" ")}
      sizes="180px"
      priority={priority}
    />
  );
}
