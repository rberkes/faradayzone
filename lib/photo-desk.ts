import { revalidatePath } from "next/cache";
import { dyneemaFaradayTravelPouch } from "@/lib/dyneema-faraday-travel-pouch";
import { womensFaradayHoodie } from "@/lib/womens-faraday-hoodie";

export function revalidateProductPhotos() {
  revalidatePath(`/products/${dyneemaFaradayTravelPouch.slug}`);
  revalidatePath(`/products/${womensFaradayHoodie.slug}`);
  revalidatePath("/shop/mens/travel");
  revalidatePath("/shop/mens");
  revalidatePath("/shop/clothing");
  revalidatePath("/shop");
  revalidatePath("/");
}
