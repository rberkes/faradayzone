export const vendor = {
  brand: "Faraday Zone",
  email: "hello@faradayzone.com",
} as const;

/** After the pre-order closes. Make, then ship. Clock does not start on each order. */
export const makeWithinDays = 60;
export const shipWithinDays = 20;

/** Campaign estimated delivery, month and year. */
export const estimatedDeliveryLabel = "December 2026";
export const estimatedDeliveryEndIso = "2026-12-31";

export const shipPromise = {
  kicker: "Estimated delivery",
  headline: estimatedDeliveryLabel,
  schedule: `After this pre-order closes: under ${makeWithinDays} days to make, under ${shipWithinDays} days to ship.`,
  full: `Estimated delivery ${estimatedDeliveryLabel}. The clock starts when this pre-order closes, not when you pay. Faraday Zone then makes it in under ${makeWithinDays} days. Shipping is under ${shipWithinDays} days after that.`,
  miss: `If Faraday Zone cannot deliver in ${estimatedDeliveryLabel}, you get written notice with a specific extra number of days or weeks, and a full refund option.`,
} as const;

export const refundPolicy = {
  summary: `Full refund to the original payment method if Faraday Zone cannot deliver in ${estimatedDeliveryLabel}, or if you cancel before we ship.`,
  how: `Email ${vendor.email}. Faraday Zone will process a refund within 30 days of a valid cancel or missed delivery month. Not store credit unless you ask for store credit.`,
} as const;

export const policyUpdated = "September 2, 2026";

export const legalNav = [
  { href: "/legal/privacy", label: "Privacy policy" },
  { href: "/legal/cookies", label: "Cookie policy" },
  { href: "/legal/terms", label: "Terms of use" },
  { href: "/legal/accessibility", label: "Accessibility" },
  { href: "/legal/privacy-rights", label: "Privacy rights request" },
  { href: "/legal/california-privacy", label: "California privacy" },
  { href: "/legal/email", label: "Email updates" },
  { href: "/legal/pre-order", label: "Pre-order terms" },
  { href: "/legal/refunds", label: "Refunds" },
] as const;
