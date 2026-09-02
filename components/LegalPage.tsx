import type { ReactNode } from "react";
import { LegalNav } from "@/components/LegalNav";
import { policyUpdated } from "@/lib/legal";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 bg-white px-4 py-16 text-black sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[13rem_minmax(0,42rem)] lg:items-start">
        <LegalNav />
        <article>
          <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-3 text-sm text-neutral-500">
            Last updated {policyUpdated}
          </p>
          <div className="mt-8 space-y-4 text-base leading-7">{children}</div>
        </article>
      </div>
    </main>
  );
}
