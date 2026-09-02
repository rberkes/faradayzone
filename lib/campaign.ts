import { dyneemaFaradayTravelPouch } from "@/lib/dyneema-faraday-travel-pouch";
import { shipPromise } from "@/lib/legal";

export const productOfTheMonth = {
  month: "September 2026",
  launchLabel: "First launch",
  product: dyneemaFaradayTravelPouch,
  nextNote: "Vote below for the October Faraday Zone launch.",
  story: {
    headline: "The Faraday wallet",
    lede: "This month Faraday Zone launches one product: a Dyneema Faraday wallet for cards, cash, keys, and a crypto hardware wallet. Pay now. We make this run after the pre-order closes.",
    points: [
      "Dyneema® outer. Faraday liner is a separate layer.",
      "YKK waterproof zipper. The liner has to close with it.",
      "Sized for cards, cash, keys, and a Ledger/Trezor-class device.",
      "Faraday Zone checkout. Not a pledge. Not another maker’s bag.",
    ],
  },
  preOrder: {
    badge: "Pre-order this wallet",
    priceLabel: dyneemaFaradayTravelPouch.priceLabel,
    cta: "Pre-order the wallet — pay now",
    signUpCta: "Create account to read updates",
    tagline:
      "Pay now for the Faraday wallet. Sign up to read Faraday Zone updates and get the Monday email.",
    steps: [
      {
        title: "You pay now",
        body: "Your card is charged today. This is a Faraday Zone purchase of the Faraday wallet.",
      },
      {
        title: "You sign up",
        body: "Create a Faraday Zone account. That is how you read launch updates.",
      },
      {
        title: "We post updates",
        body: "Faraday Zone posts here as this run moves. Every Monday we email the latest post. Not marketing. Updates only.",
      },
      {
        title: "Estimated delivery",
        body: `${shipPromise.headline}. ${shipPromise.schedule} ${shipPromise.miss}`,
      },
    ],
    included: [
      "Dyneema® Faraday wallet",
      "Dyneema® outer, Faraday liner",
      "YKK waterproof zipper",
      "Cards, cash, keys, hardware wallet",
    ],
    checkoutNote: shipPromise.full,
  },
} as const;
