"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { addToCart } from "@/lib/cart-actions";

export function AddToCartButton({
  variantId,
  availableForSale,
  label,
}: {
  variantId: string;
  availableForSale: boolean;
  label: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleClick() {
    setError(null);
    startTransition(async () => {
      try {
        await addToCart(variantId);
        router.push("/cart");
        router.refresh();
      } catch (caught) {
        setError(
          caught instanceof Error
            ? caught.message
            : "That item could not be added.",
        );
      }
    });
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={!availableForSale || isPending}
        className="inline-flex h-12 w-full items-center justify-center bg-header px-4 text-sm font-medium text-header-foreground disabled:opacity-50"
      >
        {!availableForSale
          ? "Not available"
          : isPending
            ? "Adding…"
            : label}
      </button>
      {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
    </div>
  );
}
