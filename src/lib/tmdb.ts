import { MovieDetails, PopularMoviesResponse } from "../types/movie";

const API_KEY = process.env.API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

if (!API_KEY) {
  throw new Error("Missing TMDB_API_KEY environment variable");
}

async function fetchFromTMDB<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    next: { revalidate: 21600 },
  });

  if (!res.ok) {
    throw new Error(`TMDB request failed: ${res.status}`);
  }

  return res.json();
}

export async function getPopularMovies(page = 1) {
  return fetchFromTMDB<PopularMoviesResponse>(
    `/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`,
  );
}

export async function getMovieDetails(id: string) {
  return fetchFromTMDB<MovieDetails>(
    `/movie/${id}?api_key=${API_KEY}&language=en-US`,
  );
}

export function getPosterUrl(path: string | null, size = "w500") {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}

export function getBackdropUrl(path: string | null, size = "w1280") {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}
