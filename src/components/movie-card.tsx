import Image from "next/image";
import Link from "next/link";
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
      className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-white/20"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-neutral-900">
        {poster ? (
          <Image
            src={poster}
            alt={movie.title}
            fill
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
          />
        ) : null}
      </div>

      <div className="space-y-2 p-4">
        <h2 className="line-clamp-1 text-sm font-medium md:text-base">
          {movie.title}
        </h2>

        <div className="flex items-center justify-between text-xs text-neutral-400">
          <span>{movie.release_date || "Unknown date"}</span>
          <span>⭐ {movie.vote_average.toFixed(1)}</span>
        </div>
      </div>
    </Link>
  );
}
