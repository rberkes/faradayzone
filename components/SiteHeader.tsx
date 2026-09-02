"use client";

import { Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { primaryNav } from "@/lib/nav";

export function SiteHeader({ cartCount = 0 }: { cartCount?: number }) {
  return (
    <header className="bg-header text-header-foreground">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-header-foreground"
        >
          Faraday Zone
        </Link>
        <nav
          aria-label="Primary"
          className="flex items-center gap-4 text-sm text-header-foreground sm:gap-6"
        >
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.href === "/cart" && cartCount > 0
                ? `${item.label} (${cartCount})`
                : item.label}
            </Link>
          ))}
          <Show when="signed-out">
            <Link href="/sign-in" className="hover:underline">
              Sign in
            </Link>
            <Link href="/sign-up" className="hover:underline">
              Sign up
            </Link>
          </Show>
          <Show when="signed-in">
            <Link href="/account" className="hover:underline">
              Updates
            </Link>
            <UserButton />
          </Show>
        </nav>
      </div>
    </header>
  );
}
