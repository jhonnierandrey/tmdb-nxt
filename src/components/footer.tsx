import Image from "next/image";
import Link from "next/link";

import tmdbLogo from "@/app/tmdblogo.svg";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-neutral-950/95">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 pointer-coarse:gap-0 px-4 py-6 text-sm text-neutral-400 md:px-6">
        <p>
          © {year}{" "}
          <Link
            href="https://jaesmadeit.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center text-white transition hover:text-marquee pointer-coarse:min-h-11"
          >
            JAES Made It
          </Link>
        </p>

        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>Made with</span>

          <Link
            href="https://nextjs.org"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center text-white transition hover:text-marquee pointer-coarse:min-h-11"
          >
            NextJS
          </Link>

          <span>+</span>

          <Link
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center text-white transition hover:text-marquee pointer-coarse:min-h-11"
          >
            TMDB
          </Link>

          <span>+</span>

          <Link
            href="https://github.com/jhonnierandrey/tmdb-nxt"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center text-white transition hover:text-marquee pointer-coarse:min-h-11"
          >
            GitHub
          </Link>
        </p>

        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link
            href="https://jazr.me"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center text-white transition hover:text-marquee pointer-coarse:min-h-11"
          >
            See more
          </Link>

          <Link
            href="https://www.buymeacoffee.com/jhonnierandrey"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center text-white transition hover:text-marquee pointer-coarse:min-h-11"
          >
            BuyMeACoffee
          </Link>
        </p>

        <div className="mt-3 flex items-center gap-4 border-t border-white/10 pt-6">
          <Link
            href="https://www.themoviedb.org"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center transition hover:opacity-80 pointer-coarse:min-h-11"
          >
            <Image src={tmdbLogo} alt="TMDB" width={44} height={32} />
          </Link>
          <p>
            This product uses the TMDB API but is not endorsed or certified by
            TMDB.
          </p>
        </div>
      </div>
    </footer>
  );
}
