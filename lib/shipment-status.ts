import { shipPromise } from "@/lib/legal";

export type LaunchUpdate = {
  number: number;
  date: string;
  stage: string;
  title: string;
  body: string;
};

/**
 * Faraday Zone launch log. Newest first.
 * Add a post here each week. The Monday email sends the first item.
 */
export const launchUpdates: LaunchUpdate[] = [
  {
    number: 1,
    date: "September 1, 2026",
    stage: "Pre-order open",
    title: "Pre-order is open",
    body: `You pay now. Estimated delivery ${shipPromise.headline}. ${shipPromise.schedule} ${shipPromise.miss} New posts land here as we make this run.`,
  },
];

export const currentShipmentStatus = {
  weekOf: launchUpdates[0].date,
  stage: launchUpdates[0].stage,
  headline: launchUpdates[0].title,
  body: launchUpdates[0].body,
} as const;
