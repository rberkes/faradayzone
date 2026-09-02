import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 bg-white px-4 py-12 text-black sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Not found</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-700">
        Faraday Zone is the monthly Faraday Zone launch plus a shop of other
        makers.
      </p>
      <p className="mt-4">
        <Link href="/" className="underline">
          Product of the month
        </Link>
      </p>
    </main>
  );
}
