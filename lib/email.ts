import { Resend } from "resend";
import { productOfTheMonth } from "@/lib/campaign";
import { vendor } from "@/lib/legal";
import { launchUpdates } from "@/lib/shipment-status";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return null;
  }
  return new Resend(key);
}

function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://faradayzone.com";
}

export function unsubscribeUrl(token: string) {
  return `${siteUrl()}/unsubscribe?token=${encodeURIComponent(token)}`;
}

function statusBody(kind: "welcome" | "weekly", unsubscribeToken: string) {
  const product = productOfTheMonth.product;
  const from =
    process.env.EMAIL_FROM ?? "Faraday Zone <beth.t@example.com>";
  const accountUrl = `${siteUrl()}/account`;
  const unsub = unsubscribeUrl(unsubscribeToken);
  const latest = launchUpdates[0];
  const intro =
    kind === "welcome"
      ? `You created a Faraday Zone account to read launch updates. Same posts on the site and in this email.`
      : `Faraday Zone weekly update. Same posts as ${accountUrl}.`;

  return {
    from,
    subject:
      kind === "welcome"
        ? `Faraday Zone — you can now read ${product.name} updates`
        : `Faraday Zone update ${latest.number} — ${product.name}`,
    text: [
      `Faraday Zone updates`,
      ``,
      intro,
      ``,
      `Update ${latest.number} · ${latest.date}`,
      `Stage: ${latest.stage}`,
      latest.title,
      latest.body,
      ``,
      `Read all updates: ${accountUrl}`,
      `Questions or a refund request: ${vendor.email}`,
      ``,
      `${vendor.legalName}, d/b/a ${vendor.brand}`,
      vendor.streetAddress,
      ``,
      `Unsubscribe weekly emails: ${unsub}`,
    ].join("\n"),
  };
}

export async function sendShipmentStatusEmail(
  email: string,
  unsubscribeToken: string,
  kind: "welcome" | "weekly" = "weekly",
) {
  const resend = getResend();
  if (!resend) {
    return { skipped: true as const, reason: "RESEND_API_KEY is not set" };
  }
  const payload = statusBody(kind, unsubscribeToken);
  const result = await resend.emails.send({
    from: payload.from,
    to: email,
    subject: payload.subject,
    text: payload.text,
  });
  if (result.error) {
    throw new Error(result.error.message);
  }
  return { skipped: false as const, id: result.data?.id };
}
