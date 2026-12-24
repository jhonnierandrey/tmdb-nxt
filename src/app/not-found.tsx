import type { Metadata } from "next";
import { VT323 } from "next/font/google";
import Link from "next/link";

import { VhsScreen } from "@/components/vhs-screen";

// Not preloaded: Next.js bundles this page with every route.
const tape = VT323({ weight: "400", subsets: ["latin"], preload: false });

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main>
      <VhsScreen
        className={`min-h-[calc(100svh-4rem)] ${tape.className}`}
      >
        <h1
          data-text="Page not found"
          className="vhs-glitch relative w-fit text-7xl leading-[0.85] md:text-9xl short:text-7xl"
        >
          Page not found
        </h1>
        <p className="mt-5 max-w-[34ch] text-2xl leading-tight md:text-3xl short:mt-3 short:max-w-none short:text-2xl">
          This tape is blank. The movie or page doesn’t exist, or it has been
          removed.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex short:mt-4 min-h-12 items-center rounded-lg bg-marquee px-6 font-sans font-semibold text-black transition hover:bg-amber-300 active:scale-[0.97]"
        >
          Browse movies
        </Link>
      </VhsScreen>
    </main>
  );
}
