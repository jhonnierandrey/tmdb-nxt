export type Movie = {
  id: number;
  title: string;
  original_title: string;

  overview: string;

  poster_path: string | null;
  backdrop_path: string | null;

  release_date: string;
  original_language: string;

  popularity: number;
  vote_average: number;
  vote_count: number;

  adult: boolean;
  video: boolean;

  genre_ids: number[];
};

export type PopularMoviesResponse = {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
};

export type MovieDetails = {
  id: number;
  title: string;
  original_title: string;

  overview: string;

  poster_path: string | null;
  backdrop_path: string | null;

  release_date: string;
  original_language: string;

  popularity: number;
  vote_average: number;
  vote_count: number;

  adult: boolean;
  video: boolean;

  genres: {
    id: number;
    name: string;
  }[];

  runtime: number | null;

  homepage: string | null;
  imdb_id: string | null;

  status: string;
  tagline: string | null;
};
