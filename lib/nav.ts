export const primaryNav = [
  { href: "/#wallet", label: "The wallet" },
  { href: "/#hoodie", label: "The hoodie" },
  { href: "/#next-month", label: "Vote October" },
  { href: "/shop", label: "Shop" },
  { href: "/cart", label: "Cart" },
] as const;

export const shopNav = [
  { href: "/#wallet", label: "The wallet" },
  { href: "/shop", label: "Shop Faraday gear" },
  { href: "/shop/mens/travel", label: "Men’s travel" },
  { href: "/shop/clothing", label: "Women’s clothing" },
  { href: "/cart", label: "Cart" },
] as const;

export const makerNav = [
  { href: "https://escapezone.com", label: "Escape Zone", external: true },
  { href: "https://havnwear.com", label: "HAVN", external: true },
  { href: "https://slnt.com", label: "SLNT", external: true },
  {
    href: "https://missiondarkness.com",
    label: "Mission Darkness",
    external: true,
  },
] as const;
