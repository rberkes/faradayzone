"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { shopifyFetch } from "@/lib/shopify";
import {
  ADD_TO_CART_MUTATION,
  CREATE_CART_MUTATION,
  GET_CART_QUERY,
  REMOVE_FROM_CART_MUTATION,
  UPDATE_CART_MUTATION,
} from "@/lib/shopify-queries";
import type { Cart } from "@/lib/shopify-types";

type UserErrors = { field?: string[] | null; message: string }[];

function firstError(errors?: UserErrors) {
  return errors?.[0]?.message;
}

async function getCartId(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get("cartId")?.value;
}

async function setCartId(cartId: string) {
  const cookieStore = await cookies();
  cookieStore.set("cartId", cartId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
  });
}

async function clearCartId() {
  const cookieStore = await cookies();
  cookieStore.delete("cartId");
}

function touchCart() {
  revalidatePath("/", "layout");
  revalidatePath("/cart");
}

export async function getCart(): Promise<Cart | null> {
  const cartId = await getCartId();
  if (!cartId) {
    return null;
  }

  try {
    const data = await shopifyFetch<{ cart: Cart | null }>(GET_CART_QUERY, {
      cartId,
    });
    if (!data.cart) {
      await clearCartId();
      return null;
    }
    return data.cart;
  } catch {
    await clearCartId();
    return null;
  }
}

export async function createCart(): Promise<Cart> {
  const data = await shopifyFetch<{
    cartCreate: { cart: Cart; userErrors: UserErrors };
  }>(CREATE_CART_MUTATION);

  const error = firstError(data.cartCreate.userErrors);
  if (error || !data.cartCreate.cart) {
    throw new Error(error ?? "Cart could not be created.");
  }

  await setCartId(data.cartCreate.cart.id);
  return data.cartCreate.cart;
}

export async function addToCart(variantId: string): Promise<Cart> {
  let cart = await getCart();
  if (!cart) {
    cart = await createCart();
  }

  const data = await shopifyFetch<{
    cartLinesAdd: { cart: Cart | null; userErrors: UserErrors };
  }>(ADD_TO_CART_MUTATION, {
    cartId: cart.id,
    lines: [{ merchandiseId: variantId, quantity: 1 }],
  });

  const error = firstError(data.cartLinesAdd.userErrors);
  if (error || !data.cartLinesAdd.cart) {
    throw new Error(error ?? "That item could not be added.");
  }

  touchCart();
  return data.cartLinesAdd.cart;
}

export async function updateCartLine(
  lineId: string,
  quantity: number,
): Promise<Cart> {
  const cartId = await getCartId();
  if (!cartId) {
    throw new Error("No cart found");
  }

  const data = await shopifyFetch<{
    cartLinesUpdate: { cart: Cart | null; userErrors: UserErrors };
  }>(UPDATE_CART_MUTATION, {
    cartId,
    lines: [{ id: lineId, quantity }],
  });

  const error = firstError(data.cartLinesUpdate.userErrors);
  if (error || !data.cartLinesUpdate.cart) {
    throw new Error(error ?? "Cart could not be updated.");
  }

  touchCart();
  return data.cartLinesUpdate.cart;
}

export async function removeFromCart(lineId: string): Promise<Cart> {
  const cartId = await getCartId();
  if (!cartId) {
    throw new Error("No cart found");
  }

  const data = await shopifyFetch<{
    cartLinesRemove: { cart: Cart | null; userErrors: UserErrors };
  }>(REMOVE_FROM_CART_MUTATION, {
    cartId,
    lineIds: [lineId],
  });

  const error = firstError(data.cartLinesRemove.userErrors);
  if (error || !data.cartLinesRemove.cart) {
    throw new Error(error ?? "That item could not be removed.");
  }

  touchCart();
  return data.cartLinesRemove.cart;
}
