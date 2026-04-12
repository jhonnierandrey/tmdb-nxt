import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-neutral-950/95">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-neutral-400 md:px-6 lg:px-8">
        <p>
          © {year}{" "}
          <Link
            href="https://jaesmadeit.com"
            target="_blank"
            rel="noreferrer"
            className="text-white transition hover:text-red-500"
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
            className="text-white transition hover:text-red-500"
          >
            NextJS
          </Link>

          <span>+</span>

          <Link
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noreferrer"
            className="text-white transition hover:text-red-500"
          >
            TMDB
          </Link>

          <span>+</span>

          <Link
            href="https://github.com/jhonnierandrey/tmdb-nxt"
            target="_blank"
            rel="noreferrer"
            className="text-white transition hover:text-red-500"
          >
            GitHub
          </Link>
        </p>

        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link
            href="https://jazr.me"
            target="_blank"
            rel="noreferrer"
            className="text-white transition hover:text-red-500"
          >
            See more
          </Link>

          <Link
            href="https://www.buymeacoffee.com/jhonnierandrey"
            target="_blank"
            rel="noreferrer"
            className="text-white transition hover:text-red-500"
          >
            BuyMeACoffee
          </Link>
        </p>
      </div>
    </footer>
  );
}
