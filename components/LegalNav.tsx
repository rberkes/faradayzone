"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { legalNav } from "@/lib/legal";

export function LegalNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Legal" className="flex flex-col gap-2 text-sm">
      {legalNav.map((item) => {
        const current = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={current ? "font-medium" : "underline"}
            aria-current={current ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
