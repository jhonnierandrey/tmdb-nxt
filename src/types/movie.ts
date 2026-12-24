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

export type MovieListResponse = {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
};

export type CastMember = {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
};

export type CrewMember = {
  id: number;
  name: string;
  job: string;
};

export type Video = {
  key: string;
  site: string;
  type: string;
  official: boolean;
  published_at: string;
};

export type Provider = {
  provider_id: number;
  provider_name: string;
  logo_path: string;
};

export type WatchOptions = {
  link: string;
  flatrate?: Provider[];
  free?: Provider[];
  ads?: Provider[];
  rent?: Provider[];
  buy?: Provider[];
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

  images: {
    logos: {
      file_path: string;
      iso_639_1: string | null;
      vote_average: number;
    }[];
  };

  credits: {
    cast: CastMember[];
    crew: CrewMember[];
  };

  videos: {
    results: Video[];
  };

  recommendations: {
    results: Movie[];
  };

  release_dates: {
    results: {
      iso_3166_1: string;
      release_dates: { release_date: string; type: number }[];
    }[];
  };

  "watch/providers": {
    results: Partial<Record<string, WatchOptions>>;
  };
};
