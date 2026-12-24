"use client";

import { useLinkStatus } from "next/link";

/** Covers the clicked card with a spinner. Must be rendered inside a Link. */
export function LinkPending() {
  const { pending } = useLinkStatus();

  if (!pending) return null;

  return (
    <span
      aria-hidden
      className="link-pending absolute inset-0 flex items-center justify-center bg-black/50"
    >
      <span className="size-9 animate-spin rounded-full border-3 border-white/30 border-t-marquee" />
    </span>
  );
}
