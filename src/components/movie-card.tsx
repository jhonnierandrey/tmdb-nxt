import Link from "next/link";

import { FadeImage } from "@/components/fade-image";
import { LinkPending } from "@/components/link-pending";
import { Rating } from "@/components/rating";
import { formatDate, getYear, isUpcoming } from "@/lib";
import { getPosterUrl } from "@/lib/tmdb";
import type { Movie } from "@/types/movie";

type Props = {
  movie: Movie;
};

export function MovieCard({ movie }: Props) {
  const poster = getPosterUrl(movie.poster_path);

  return (
    <Link
      href={`/movies/${movie.id}`}
      className="group block rounded-lg transition duration-200 active:scale-[0.97] motion-safe:hover:-translate-y-0.5"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-neutral-800">
        {poster ? (
          <FadeImage
            src={poster}
            alt=""
            fill
            className="object-cover transition duration-300 motion-safe:group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-3 text-center text-sm text-neutral-300">
            No poster available
          </div>
        )}
        <LinkPending />
      </div>

      <h3 className="mt-3 line-clamp-2 leading-snug font-semibold transition-colors group-hover:text-marquee">
        {movie.title}
      </h3>

      <div className="mt-1 flex items-center gap-3 text-sm text-neutral-300">
        {isUpcoming(movie) ? (
          <span className="font-semibold text-marquee">
            {formatDate(movie.release_date)}
          </span>
        ) : (
          <>
            <span>{getYear(movie.release_date)}</span>
            <Rating movie={movie} />
          </>
        )}
      </div>
    </Link>
  );
}
