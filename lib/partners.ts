export type PartnerListing = {
  brand: string;
  name: string;
  kind: string;
  summary: string;
  href: string;
};

export const partnerShop: PartnerListing[] = [
  {
    brand: "Escape Zone",
    name: "EMF clothing, Faraday sleeves, and travel bags",
    kind: "Clothing and bags",
    summary:
      "Checkout on Escape Zone. Faraday Zone is a lead, not their store.",
    href: "https://escapezone.com",
  },
  {
    brand: "HAVN",
    name: "EMF-blocking apparel",
    kind: "Clothing",
    summary:
      "Wearables, not a phone isolation bag. Checkout on HAVN.",
    href: "https://havnwear.com",
  },
  {
    brand: "SLNT",
    name: "Faraday sleeves, wallets, and EDC bags",
    kind: "Bags",
    summary: "Checkout on SLNT. Faraday Zone is not an exclusive SLNT shop.",
    href: "https://slnt.com",
  },
  {
    brand: "Mission Darkness",
    name: "Faraday bags and forensic kits",
    kind: "Bags",
    summary:
      "Checkout on Mission Darkness. Faraday Zone does not stock their line.",
    href: "https://missiondarkness.com",
  },
];
