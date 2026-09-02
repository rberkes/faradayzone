import { launchUpdates } from "@/lib/shipment-status";

export function LaunchUpdates() {
  return (
    <ol className="mt-10 space-y-6">
      {launchUpdates.map((update) => (
        <li
          key={update.number}
          id={`update-${update.number}`}
          className="border border-neutral-200 p-6 sm:p-8"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            Update {update.number} · {update.stage}
          </p>
          <p className="mt-2 text-sm text-neutral-500">{update.date}</p>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight">
            {update.title}
          </h3>
          <p className="mt-4 text-base leading-7 text-neutral-700">
            {update.body}
          </p>
        </li>
      ))}
    </ol>
  );
}
