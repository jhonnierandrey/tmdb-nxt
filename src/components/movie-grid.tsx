import { MovieCard } from "./movie-card";
import type { Movie } from "@/types/movie";

type Props = {
  movies: Movie[];
};

export function MovieGrid({ movies }: Props) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
