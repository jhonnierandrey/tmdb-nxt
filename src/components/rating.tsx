import { formatVoteAverage } from "@/lib/utils";
import type { Movie } from "@/types/movie";

type Props = {
  movie: Pick<Movie, "vote_average" | "vote_count">;
  showVotes?: boolean;
};

export function Rating({ movie, showVotes = false }: Props) {
  if (!movie.vote_count) return <span>No ratings yet</span>;

  return (
    <span className="inline-flex items-center gap-1.5">
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className="size-4 fill-marquee"
      >
        <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z" />
      </svg>
      <span>
        <span className="sr-only">Rated </span>
        {formatVoteAverage(movie.vote_average)}
        <span className="sr-only"> out of 10</span>
      </span>
      {showVotes ? (
        <span className="text-neutral-300">
          ({movie.vote_count.toLocaleString("en-US")}{" "}
          {movie.vote_count === 1 ? "vote" : "votes"})
        </span>
      ) : null}
    </span>
  );
}
