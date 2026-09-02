import { estimatedDeliveryLabel } from "@/lib/legal";

export const dyneemaFaradayTravelPouch = {
  slug: "dyneema-faraday-travel-pouch",
  path: "/products/dyneema-faraday-wallet",
  handle: "dyneema-faraday-wallet",
  brand: "Faraday Zone",
  name: "Dyneema® Faraday Wallet",
  kicker: "Men’s travel",
  priceLabel: "$110.00",
  status:
    `First Faraday Zone launch. Faraday wallet. Pre-order. Pay now. Estimated delivery ${estimatedDeliveryLabel}.`,
  summary:
    "A Faraday wallet for cards, cash, keys, and a crypto hardware wallet. Dyneema® outer, Faraday liner, YKK waterproof zipper. Men’s travel. Isolation wallet, not apparel.",
  notes: [
    "This is the Faraday Zone wallet. Faraday-lined pocket for a Ledger/Trezor-class device, plus cards and cash. It lives at /shop/mens/travel so it is not a women’s hoodie and not a Mission Darkness bag.",
    "Dyneema® is the outer. The Faraday liner is separate. The liner still has to close with the zipper or it is only an RFID sleeve.",
    "A crypto hardware wallet is already offline for keys. Faraday is for travel — Bluetooth models, phones in the same pocket, RFID cards — not an invented remote-hack score.",
  ],
  who: "Travelers carrying a hardware wallet and cards who want one Faraday wallet, not a forensic evidence bag.",
  specs: [
    { label: "Maker", value: "Faraday Zone" },
    { label: "Type", value: "Faraday wallet / travel pouch" },
    { label: "Line", value: "Men’s travel" },
    { label: "Outer", value: "Dyneema® composite shell" },
    { label: "Liner", value: "Faraday fabric, separate from the outer" },
    { label: "Zipper", value: "YKK waterproof" },
    { label: "Status", value: `Pre-order — pay now. Estimated delivery ${estimatedDeliveryLabel}` },
  ],
  photoSlots: ["Front", "Open", "Hardware wallet"] as const,
  photoPrefix: "products/dyneema-faraday-travel-pouch/",
  imageDir: "public/products/dyneema-faraday-travel-pouch",
} as const;
