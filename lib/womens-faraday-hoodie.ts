import { estimatedDeliveryLabel } from "@/lib/legal";

export const womensFaradayHoodie = {
  slug: "womens-faraday-hoodie-jacket",
  handle: "womens-faraday-hoodie-jacket",
  brand: "Faraday Zone",
  name: "Women’s Faraday Hoodie Jacket",
  kicker: "Faraday Zone",
  priceLabel: "Pre-order",
  status: "October vote candidate. Paid pre-order when this run is the Faraday Zone launch.",
  summary:
    "A women’s hoodie jacket with a conductive-fiber layer, sold as Faraday Zone apparel. Wearable EMF clothing, not a bag for taking a phone off-network.",
  notes: [
    "This is Faraday Zone’s own garment, not a listing of HAVN, SYB, or Lambs. It lives on the clothing hub so a hoodie never ranks as a best Faraday bag.",
    "A hoodie does not isolate a device. If you need a phone fully off-network, use a bag or cage. This jacket is daily wear with a shielding layer in the fabric.",
    `Pre-order means you pay now. Estimated delivery ${estimatedDeliveryLabel}. Same Faraday Zone cart as other Faraday Zone products, once this jacket is for sale. No invented dB score until Faraday Zone tests a unit.`,
  ],
  who: "Women who want Faraday-style daily wear, not forensic isolation.",
  specs: [
    { label: "Maker", value: "Faraday Zone" },
    { label: "Type", value: "Apparel / women’s hoodie jacket" },
    { label: "Fit", value: "Women’s" },
    { label: "Shielding", value: "Conductive fiber in the garment (spec on the page when fabric and lab notes land)" },
    { label: "Status", value: `Pre-order — pay now. Estimated delivery ${estimatedDeliveryLabel}` },
  ],
  path: "/products/womens-faraday-hoodie-jacket",
  photoSlots: ["Colors", "Olive", "Charcoal", "Blush", "Worn"] as const,
  photoPrefix: "products/womens-faraday-hoodie-jacket/",
  imageDir: "public/products/womens-faraday-hoodie-jacket",
} as const;

const photoRoot = `/products/${womensFaradayHoodie.slug}`;

export const hoodieLookPhotos = {
  lineup: {
    src: `${photoRoot}/00-colors.jpg`,
    alt: `${womensFaradayHoodie.name} in blush, olive, and charcoal`,
    width: 1024,
    height: 768,
  },
  colors: [
    {
      src: `${photoRoot}/01-olive.jpg`,
      name: "Olive",
      width: 819,
      height: 1024,
    },
    {
      src: `${photoRoot}/02-charcoal.jpg`,
      name: "Charcoal",
      width: 819,
      height: 1024,
    },
    {
      src: `${photoRoot}/03-blush.jpg`,
      name: "Blush",
      width: 819,
      height: 1024,
    },
  ],
  lifestyle: {
    src: `${photoRoot}/04-lifestyle.jpg`,
    alt: `${womensFaradayHoodie.name} worn in blush, olive, and charcoal`,
    width: 1024,
    height: 682,
  },
} as const;
