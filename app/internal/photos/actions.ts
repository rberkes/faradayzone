"use server";

import { del } from "@vercel/blob";
import { redirect } from "next/navigation";
import {
  clearPhotoAuth,
  isPhotoAuthed,
  passwordMatches,
  setPhotoAuth,
} from "@/lib/photo-auth";
import { isLaunchBlobUrl } from "@/lib/product-images";
import { revalidateProductPhotos } from "@/lib/photo-desk";

export async function loginPhotos(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (!passwordMatches(password)) {
    redirect("/internal/photos?error=1");
  }
  await setPhotoAuth();
  redirect("/internal/photos");
}

export async function logoutPhotos() {
  await clearPhotoAuth();
  redirect("/internal/photos");
}

export async function deleteProductPhoto(url: string) {
  if (!(await isPhotoAuthed())) {
    throw new Error("Not signed in");
  }
  if (!isLaunchBlobUrl(url)) {
    throw new Error("Not a Faraday Zone product photo");
  }
  await del(url);
  revalidateProductPhotos();
}

export async function refreshProductPhotos() {
  if (!(await isPhotoAuthed())) {
    throw new Error("Not signed in");
  }
  revalidateProductPhotos();
}
