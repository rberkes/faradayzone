export const nextMonthPoll = {
  id: "2026-10",
  month: "October 2026",
  heading: "Vote the October launch",
  lede: "Six Faraday Zone products. One vote. The winning card is next month’s pre-order. Sign in to vote. You can change your vote until we lock October.",
} as const;

export const nextMonthProducts = [
  {
    slug: "womens-faraday-hoodie-jacket",
    name: "Women’s Faraday Hoodie Jacket",
    line: "Women’s clothing",
    summary:
      "Daily wear with a conductive-fiber layer. Apparel, not a bag for taking a phone off-network.",
    href: "/products/womens-faraday-hoodie-jacket",
  },
  {
    slug: "mens-faraday-travel-hoodie",
    name: "Men’s Faraday Travel Hoodie",
    line: "Men’s clothing",
    summary:
      "A men’s travel hoodie with a shielding layer in the fabric. Wearable, not a forensic pouch.",
    href: null,
  },
  {
    slug: "faraday-phone-sleeve",
    name: "Faraday Phone Sleeve",
    line: "Travel",
    summary:
      "A sleeve sized for a phone. Isolation pouch, not clothing. Faraday liner has to close or it is only an RFID sleeve.",
    href: null,
  },
  {
    slug: "faraday-laptop-sleeve",
    name: "Faraday Laptop Sleeve",
    line: "Bags",
    summary:
      "A sleeve for a laptop or tablet in transit. Faraday Zone bag, not a maker’s forensic kit.",
    href: null,
  },
  {
    slug: "faraday-neck-pillow",
    name: "Faraday Neck Pillow",
    line: "Travel",
    summary:
      "A travel neck pillow with a Faraday pocket for a phone. Pocket still has to close.",
    href: null,
  },
  {
    slug: "faraday-sling",
    name: "Faraday Sling",
    line: "Bags",
    summary:
      "A one-strap sling with a Faraday pocket for a phone and cards. Everyday bag, not a cage.",
    href: null,
  },
] as const;

export type NextMonthSlug = (typeof nextMonthProducts)[number]["slug"];

export function isNextMonthSlug(value: string): value is NextMonthSlug {
  return nextMonthProducts.some((product) => product.slug === value);
}
