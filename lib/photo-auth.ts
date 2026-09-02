import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "fz_photos";
const COOKIE_PAYLOAD = "faradayzone-photos";

function secret() {
  return process.env.PHOTO_UPLOAD_SECRET ?? "";
}

export function photoAuthConfigured() {
  return secret().length >= 8;
}

function cookieToken() {
  return createHmac("sha256", secret()).update(COOKIE_PAYLOAD).digest("hex");
}

function sameValue(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  if (a.length !== b.length) {
    return false;
  }
  return timingSafeEqual(a, b);
}

export async function isPhotoAuthed() {
  if (!photoAuthConfigured()) {
    return false;
  }
  const jar = await cookies();
  const value = jar.get(COOKIE)?.value;
  if (!value) {
    return false;
  }
  return sameValue(value, cookieToken());
}

export function passwordMatches(input: string) {
  if (!photoAuthConfigured()) {
    return false;
  }
  return sameValue(input, secret());
}

export async function setPhotoAuth() {
  const jar = await cookies();
  jar.set(COOKIE, cookieToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.VERCEL === "1",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearPhotoAuth() {
  const jar = await cookies();
  jar.delete(COOKIE);
}
