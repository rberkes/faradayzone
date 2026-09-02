export const vendor = {
  legalName: "888 LLC",
  brand: "Faraday Zone",
  formedIn: "Ohio",
  email: "hello@faradayzone.com",
  streetAddress: "3593 Medina Rd #106, Medina, Ohio 44256",
} as const;

export const sellerLine = `${vendor.legalName}, an Ohio limited liability company, doing business as ${vendor.brand}`;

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
  how: `Email ${vendor.email}. 888 LLC will process a refund within 30 days of a valid cancel or missed delivery month. Not store credit unless you ask for store credit.`,
} as const;
