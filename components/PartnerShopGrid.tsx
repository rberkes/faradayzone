import { partnerShop, type PartnerListing } from "@/lib/partners";

function PartnerCard({ listing }: { listing: PartnerListing }) {
  return (
    <a
      href={listing.href}
      target="_blank"
      rel="noopener noreferrer"
      className="block border border-neutral-200 p-6 hover:bg-neutral-50"
    >
      <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">
        {listing.brand}
      </p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight">
        {listing.name}
      </h3>
      <p className="mt-2 text-sm text-neutral-500">{listing.kind}</p>
      <p className="mt-3 text-sm leading-6 text-neutral-700">{listing.summary}</p>
      <p className="mt-4 text-sm font-medium">Shop at {listing.brand}</p>
    </a>
  );
}

export function PartnerShopGrid({
  listings = partnerShop,
}: {
  listings?: readonly PartnerListing[];
}) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">
      {listings.map((listing) => (
        <li key={listing.brand}>
          <PartnerCard listing={listing} />
        </li>
      ))}
    </ul>
  );
}
