"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-24 md:px-6">
      <h1 className="font-display text-5xl font-extrabold md:text-6xl">
        We couldn’t load this page
      </h1>
      <p className="mt-4 max-w-xl text-neutral-300">
        The movie database didn’t respond as expected. This is usually
        temporary.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-8 inline-flex min-h-12 cursor-pointer items-center rounded-lg bg-marquee px-6 font-semibold text-black transition hover:bg-amber-300 active:scale-[0.97]"
      >
        Try again
      </button>
    </main>
  );
}
