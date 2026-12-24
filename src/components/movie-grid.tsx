import type { Movie } from "@/types/movie";
import { MovieCard } from "./movie-card";
import { Reveal } from "./reveal";

type Props = {
  movies: Movie[];
};

export function MovieGrid({ movies }: Props) {
  return (
    <Reveal className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
      {movies.map((movie) => (
        // The wrapper keeps the reveal separate from the card's hover motion.
        <div key={movie.id}>
          <MovieCard movie={movie} />
        </div>
      ))}
    </Reveal>
  );
}
