"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { removeFromCart, updateCartLine } from "@/lib/cart-actions";
import { formatMoney } from "@/lib/money";
import type { CartLine } from "@/lib/shopify-types";

export function CartLineItem({ line }: { line: CartLine }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function refresh(action: () => Promise<unknown>) {
    startTransition(async () => {
      await action();
      router.refresh();
    });
  }

  return (
    <li
      className="grid gap-4 border-b border-neutral-200 py-6 sm:grid-cols-[1fr_auto] sm:items-center"
      style={{ opacity: isPending ? 0.5 : 1 }}
    >
      <div>
        <p className="font-medium">{line.merchandise.product.title}</p>
        {line.merchandise.title !== "Default Title" ? (
          <p className="mt-1 text-sm text-neutral-500">{line.merchandise.title}</p>
        ) : null}
        <p className="mt-2 text-sm text-neutral-600">
          {formatMoney(line.merchandise.price)}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() =>
            refresh(() =>
              line.quantity <= 1
                ? removeFromCart(line.id)
                : updateCartLine(line.id, line.quantity - 1),
            )
          }
          disabled={isPending}
          className="inline-flex h-11 w-11 items-center justify-center border border-neutral-200 text-sm"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="w-6 text-center text-sm tabular-nums">{line.quantity}</span>
        <button
          type="button"
          onClick={() =>
            refresh(() => updateCartLine(line.id, line.quantity + 1))
          }
          disabled={isPending}
          className="inline-flex h-11 w-11 items-center justify-center border border-neutral-200 text-sm"
          aria-label="Increase quantity"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => refresh(() => removeFromCart(line.id))}
          disabled={isPending}
          className="ml-2 text-sm underline underline-offset-2"
        >
          Remove
        </button>
      </div>
    </li>
  );
}
