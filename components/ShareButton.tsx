"use client";

import { useState } from "react";

export function ShareButton({
  title,
  text,
  path,
  label = "Share",
  variant = "button",
}: {
  title: string;
  text: string;
  path: string;
  label?: string;
  variant?: "button" | "text";
}) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = new URL(path, window.location.origin).toString();
    const payload = { title, text, url };

    try {
      if (typeof navigator.share === "function") {
        await navigator.share(payload);
        return;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked in embedded browsers.
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className={
        variant === "text"
          ? "text-sm underline underline-offset-2"
          : "inline-flex h-11 w-full items-center justify-center border border-neutral-200 px-4 text-sm font-medium sm:w-auto"
      }
    >
      {copied ? "Link copied" : label}
    </button>
  );
}
