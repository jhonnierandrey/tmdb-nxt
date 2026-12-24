import Link from "next/link";

import { FadeImage } from "@/components/fade-image";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { Rating } from "@/components/rating";
import { TrailerButton } from "@/components/trailer-button";
import { formatDate } from "@/lib";
import { getBackdropUrl, getLogoUrl, REGION } from "@/lib/tmdb";
import type { Movie } from "@/types/movie";

type HeroProps = {
  movie: Movie;
  logoPath?: string | null;
  trailerKey?: string | null;
  /** Set on the first slide only: it is the main image of the page. */
  preload?: boolean;
};

export function Hero({
  movie,
  logoPath = null,
  trailerKey = null,
  preload = false,
}: HeroProps) {
  const backdrop = getBackdropUrl(movie.backdrop_path, "original");
  const logo = getLogoUrl(logoPath);

  return (
    <div className="relative isolate flex h-full min-h-[72svh] items-end overflow-hidden bg-neutral-900 md:min-h-[80svh]">
      <div className="absolute inset-0 -z-10">
        <HeroBackdrop
          src={backdrop}
          preload={preload}
          className="object-[60%_20%]"
        />
      </div>
      {/* Darken only the area behind the text, and blend into the page. */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-4/5 bg-gradient-to-t from-neutral-950 via-neutral-950/75 to-transparent md:h-1/2 md:via-neutral-950/50" />
      <div className="absolute inset-y-0 left-0 -z-10 hidden w-3/5 bg-gradient-to-r from-neutral-950/90 via-neutral-950/60 to-transparent md:block" />

      <div className="parallax-front mx-auto w-full max-w-7xl px-4 pt-40 pb-20 md:px-6 md:pb-14 short:pt-6 short:pb-6">
        <h2 className="max-w-3xl font-display text-6xl leading-[0.92] font-extrabold text-balance md:text-8xl short:text-6xl">
          {logo ? (
            // The fixed-size box stops the page shifting when the logo loads.
            <span className="relative block h-28 max-w-md md:h-44 short:h-24">
              <FadeImage
                src={logo}
                alt={movie.title}
                fill
                preload={preload}
                className="object-contain object-left-bottom"
                sizes="448px"
              />
            </span>
          ) : (
            movie.title
          )}
        </h2>

        <div className="mt-5 flex short:mt-3 flex-wrap items-center gap-x-5 gap-y-2">
          <Rating movie={movie} />
          <span>
            Released {formatDate(movie.release_date)} ({REGION})
          </span>
        </div>

        <p className="mt-4 line-clamp-3 short:mt-2 short:line-clamp-1 max-w-[60ch] text-lg leading-relaxed text-neutral-200">
          {movie.overview || "No overview available for this movie yet."}
        </p>

        <div className="mt-7 flex short:mt-4 flex-wrap gap-3">
          <Link
            href={`/movies/${movie.id}`}
            className="inline-flex min-h-12 items-center rounded-lg bg-marquee px-6 font-semibold text-black transition hover:bg-amber-300 active:scale-[0.97]"
          >
            View details
          </Link>
          {trailerKey ? (
            <TrailerButton videoKey={trailerKey} title={movie.title} />
          ) : null}
        </div>
      </div>
    </div>
  );
}
