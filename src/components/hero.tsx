import Link from "next/link";
import Image from "next/image";

import { getBackdropUrl } from "@/lib/tmdb";
import { formatDate, getYear } from "@/lib";
import type { Movie } from "@/types/movie";

type HeroProps = {
  movie: Movie;
};

export function Hero({ movie }: HeroProps) {
  const backdrop = getBackdropUrl(movie.backdrop_path, "w1280");

  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-white/5">
      <div className="absolute inset-0">
        {backdrop ? (
          <Image
            src={backdrop}
            alt={movie.title}
            fill
            priority
            className="object-cover opacity-30"
            sizes="100vw"
          />
        ) : (
          <div className="h-full w-full bg-neutral-900" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/85 to-neutral-950/50" />
      </div>

      <div className="relative max-w-3xl px-6 py-10 md:px-10 md:py-14">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
          Featured movie
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-5xl">
          {movie.title}
        </h1>

        <div className="mt-4 flex flex-wrap gap-3 text-sm text-neutral-300">
          <span>{getYear(movie.release_date)}</span>
          <span>•</span>
          <span>{formatDate(movie.release_date)}</span>
          <span>•</span>
          <span>⭐ {movie.vote_average.toFixed(1)}</span>
        </div>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-neutral-300 md:text-base">
          {movie.overview || "No overview available for this movie yet."}
        </p>

        <div className="mt-8">
          <Link
            href={`/movies/${movie.id}`}
            className="inline-flex items-center rounded-full border border-white/10 bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:scale-[1.02]"
          >
            View details
          </Link>
        </div>
      </div>
    </section>
  );
}
