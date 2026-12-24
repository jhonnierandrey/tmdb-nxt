import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CastList } from "@/components/cast-list";
import { CrewLine } from "@/components/crew-line";
import { FadeImage } from "@/components/fade-image";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { MovieGrid } from "@/components/movie-grid";
import { Rating } from "@/components/rating";
import { SectionHeader } from "@/components/section-header";
import { TrailerButton } from "@/components/trailer-button";
import { WatchProviders } from "@/components/watch-providers";
import {
  formatDate,
  formatRuntime,
  getBackdropUrl,
  getMovieDetails,
  getPosterUrl,
  getRegionalRelease,
  getWatchOptions,
  isUpcoming,
  pickCrew,
  pickSimilarMovies,
  pickTrailerKey,
  REGION,
  TMDBError,
} from "@/lib";

// Fills every row of the 2, 3 and 6 column grid.
const SIMILAR_COUNT = 6;

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function loadMovie(id: string) {
  // Other words would reach list endpoints such as /movie/popular.
  if (!/^\d+$/.test(id)) notFound();

  try {
    return await getMovieDetails(id);
  } catch (error) {
    if (error instanceof TMDBError && error.status === 404) notFound();
    throw error;
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const movie = await loadMovie(id);
  const image = getBackdropUrl(movie.backdrop_path);
  const description = movie.overview || undefined;

  return {
    title: movie.title,
    description,
    openGraph: {
      title: movie.title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function MovieDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const movie = await loadMovie(id);

  const poster = getPosterUrl(movie.poster_path);
  const backdrop = getBackdropUrl(movie.backdrop_path, "original");
  const release = getRegionalRelease(movie);
  const upcoming = isUpcoming({
    release_date: release.date,
    status: movie.status,
  });
  const trailerKey = pickTrailerKey(movie);
  const similar = pickSimilarMovies(movie, SIMILAR_COUNT);

  return (
    <main>
      <div className="relative h-[56vw] max-h-[68svh] overflow-hidden">
        <HeroBackdrop src={backdrop} preload className="object-[50%_20%]" />
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-transparent" />
      </div>

      <div className="relative mx-auto -mt-20 grid max-w-7xl grid-cols-[112px_1fr] gap-x-5 gap-y-8 px-4 pb-16 md:-mt-48 md:grid-cols-[280px_1fr] md:gap-x-10 md:px-6 short:-mt-24 short:grid-cols-[160px_1fr]">
        <div className="relative aspect-[2/3] self-start overflow-hidden rounded-lg bg-neutral-800 shadow-2xl md:row-span-2">
          {poster ? (
            <FadeImage
              src={poster}
              alt={`${movie.title} poster`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 112px, 280px"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-3 text-center text-sm text-neutral-300">
              No poster available
            </div>
          )}
        </div>

        <div className="self-end">
          <h1 className="font-display text-4xl leading-[0.95] font-extrabold text-balance md:text-7xl short:text-5xl">
            {movie.title}
          </h1>
          {movie.tagline ? (
            <p className="mt-2 text-neutral-200 md:mt-3 md:text-xl">
              {movie.tagline}
            </p>
          ) : null}
        </div>

        <div className="col-span-2 md:col-span-1">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {upcoming ? (
              <span className="rounded bg-marquee px-2 py-0.5 font-semibold text-black">
                Upcoming
              </span>
            ) : (
              <Rating movie={movie} showVotes />
            )}
            <span>
              {release.date
                ? `${upcoming ? "Releases" : "Released"} ${formatDate(release.date)}${release.isRegional ? ` (${REGION})` : ""}`
                : "Release date to be announced"}
            </span>
            {movie.runtime ? <span>{formatRuntime(movie.runtime)}</span> : null}
          </div>

          {movie.genres.length ? (
            <p className="mt-3 text-neutral-300">
              {movie.genres.map((genre) => genre.name).join(", ")}
            </p>
          ) : null}

          <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-neutral-200">
            {movie.overview || "No overview available for this movie yet."}
          </p>

          <div className="mt-5">
            <CrewLine
              label="Directed by"
              role="director"
              people={pickCrew(movie, ["Director"])}
            />
            <CrewLine
              label="Written by"
              role="writer"
              people={pickCrew(movie, ["Writer", "Screenplay"])}
            />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {trailerKey ? (
              <TrailerButton
                videoKey={trailerKey}
                title={movie.title}
                primary
              />
            ) : null}
            <Link
              href={upcoming ? "/#upcoming" : "/#released"}
              className="inline-flex min-h-12 items-center rounded-lg border border-white/25 px-6 font-semibold transition hover:border-white/60 hover:bg-white/10 active:scale-[0.97]"
            >
              {upcoming ? "Browse upcoming movies" : "Browse released movies"}
            </Link>
          </div>
        </div>
      </div>

      <WatchProviders options={getWatchOptions(movie)} region={REGION} />

      <CastList cast={movie.credits.cast} />

      {similar.length ? (
        <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6 md:pb-20">
          <SectionHeader
            title="More like this"
            description={`Picked for people who like ${movie.title}.`}
          />
          <MovieGrid movies={similar} />
        </section>
      ) : null}
    </main>
  );
}
