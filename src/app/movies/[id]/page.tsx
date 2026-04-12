import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getBackdropUrl, getMovieDetails, getPosterUrl } from "@/lib/tmdb";
import { formatRuntime, getYear } from "@/lib";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function MovieDetailsPage({ params }: PageProps) {
  const { id } = await params;

  let movie;

  try {
    movie = await getMovieDetails(id);
  } catch {
    notFound();
  }

  const poster = getPosterUrl(movie.poster_path, "w500");
  const backdrop = getBackdropUrl(movie.backdrop_path, "w1280");

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <section className="relative isolate flex min-h-screen w-full overflow-hidden border-b border-white/10">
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

          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/60" />
        </div>

        <div className="relative flex w-full items-center px-6 py-10 md:px-12 lg:px-20">
          <div className="grid w-full max-w-7xl grid-cols-1 gap-10 md:grid-cols-[320px_1fr]">
            {/* Poster */}
            <div className="mx-auto w-full max-w-[320px]">
              <div className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                {poster ? (
                  <Image
                    src={poster}
                    alt={movie.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 70vw, 320px"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-neutral-500">
                    No poster available
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center">
              <Link
                href="/"
                className="mb-6 inline-flex w-fit items-center text-sm text-neutral-300 hover:text-white"
              >
                ← Back
              </Link>

              <p className="mb-3 text-xs uppercase tracking-[0.25em] text-neutral-400">
                {movie.original_language.toUpperCase()} •{" "}
                {getYear(movie.release_date)}
              </p>

              <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
                {movie.title}
              </h1>

              {movie.tagline && (
                <p className="mt-3 text-lg italic text-neutral-300">
                  {movie.tagline}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-white/10 px-3 py-1.5">
                  ⭐ {movie.vote_average.toFixed(1)}
                </span>

                {movie.runtime && (
                  <span className="rounded-full bg-white/10 px-3 py-1.5">
                    {formatRuntime(movie.runtime)}
                  </span>
                )}
              </div>

              <p className="mt-8 max-w-2xl text-neutral-300 leading-7">
                {movie.overview}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
