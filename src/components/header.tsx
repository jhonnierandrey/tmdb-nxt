import Link from "next/link";

const linkClass =
  "inline-flex min-h-11 items-center text-neutral-300 transition hover:text-white active:text-marquee";

export function Header() {
  return (
    <header className="sticky top-0 z-20 bg-neutral-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-display text-2xl font-extrabold transition hover:text-marquee"
        >
          TMDB Explorer
        </Link>

        <nav aria-label="Main" className="flex gap-5 md:gap-8">
          <Link href="/#released" className={linkClass}>
            Released
          </Link>
          <Link href="/#upcoming" className={linkClass}>
            Upcoming
          </Link>
        </nav>
      </div>
    </header>
  );
}
