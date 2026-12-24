import type {
  CrewMember,
  Movie,
  MovieDetails,
  MovieListResponse,
  WatchOptions,
} from "../types/movie";
import { addDays, getToday, isUpcoming } from "./utils";

const API_KEY = process.env.API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

/** Country used for release dates and for where to watch. */
export const REGION = "US";

// TMDB release types: limited theatrical, theatrical and digital. Premieres
// and festivals (1) don't count as a release.
const RELEASE_TYPES = [2, 3, 4];
const REGION_FILTER = `region=${REGION}&with_release_type=${RELEASE_TYPES.join("|")}`;

if (!API_KEY) {
  throw new Error("Missing API_KEY environment variable");
}

export class TMDBError extends Error {
  constructor(readonly status: number) {
    super(`TMDB request failed: ${status}`);
    this.name = "TMDBError";
  }
}

async function fetchFromTMDB<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    next: { revalidate: 21600 },
  });

  if (!res.ok) {
    throw new TMDBError(res.status);
  }

  return res.json();
}

async function discoverMovies(filter: string, page = 1) {
  const data = await fetchFromTMDB<MovieListResponse>(
    `/discover/movie?api_key=${API_KEY}&language=en-US&sort_by=popularity.desc&page=${page}&${filter}`,
  );

  return data.results;
}

/** A movie can move between pages while they load, so repeats are removed. */
async function discoverPages(filter: string, count: number) {
  const pages = await Promise.all(
    Array.from({ length: count }, (_, index) =>
      discoverMovies(filter, index + 1),
    ),
  );

  return [...new Map(pages.flat().map((movie) => [movie.id, movie])).values()];
}

/** Popular movies that are out in the release region. */
export async function getReleasedMovies() {
  const movies = await discoverPages(
    `${REGION_FILTER}&release_date.lte=${getToday()}`,
    2,
  );

  return movies.filter((movie) => !isUpcoming(movie));
}

/**
 * Popular movies that are not out yet in the release region.
 *
 * TMDB also matches released movies with a later date still to come, such as a
 * streaming release or a return to theaters. It returns their first date, so
 * they are filtered out here. That leaves about half of the results, which is
 * why three pages are requested.
 */
export async function getUpcomingMovies() {
  const movies = await discoverPages(
    `${REGION_FILTER}&release_date.gte=${addDays(getToday(), 1)}`,
    3,
  );

  return movies.filter((movie) => isUpcoming(movie));
}

export async function getMovieDetails(id: string) {
  return fetchFromTMDB<MovieDetails>(
    `/movie/${id}?api_key=${API_KEY}&language=en-US&append_to_response=images,credits,videos,recommendations,release_dates,watch/providers&include_image_language=en,null`,
  );
}

/** Best-rated English title logo. SVGs are skipped: next/image blocks them. */
export function pickLogoPath(movie: MovieDetails): string | null {
  const logos = movie.images.logos
    .filter(
      (logo) => logo.iso_639_1 === "en" && !logo.file_path.endsWith(".svg"),
    )
    .sort((a, b) => b.vote_average - a.vote_average);

  return logos[0]?.file_path ?? null;
}

/** People with any of the given jobs. Someone with several is listed once. */
export function pickCrew(movie: MovieDetails, jobs: string[]): CrewMember[] {
  const people = movie.credits.crew.filter((person) =>
    jobs.includes(person.job),
  );

  return [...new Map(people.map((person) => [person.id, person])).values()];
}

/**
 * First release date in the release region. Falls back to TMDB's main date,
 * which can belong to another country.
 */
export function getRegionalRelease(movie: MovieDetails): {
  date: string;
  isRegional: boolean;
} {
  const dates = movie.release_dates.results
    .find((country) => country.iso_3166_1 === REGION)
    ?.release_dates.filter((release) => RELEASE_TYPES.includes(release.type))
    .map((release) => release.release_date.slice(0, 10))
    .sort();

  return dates?.length
    ? { date: dates[0], isRegional: true }
    : { date: movie.release_date, isRegional: false };
}

/** YouTube key of the newest trailer, preferring official ones. */
export function pickTrailerKey(movie: MovieDetails): string | null {
  const trailers = movie.videos.results
    .filter((video) => video.site === "YouTube" && video.type === "Trailer")
    .sort(
      (a, b) =>
        Number(b.official) - Number(a.official) ||
        b.published_at.localeCompare(a.published_at),
    );

  return trailers[0]?.key ?? null;
}

/** Recommended movies that are already out and have a poster. */
export function pickSimilarMovies(movie: MovieDetails, count: number): Movie[] {
  return movie.recommendations.results
    .filter((item) => item.poster_path && !item.adult && !isUpcoming(item))
    .slice(0, count);
}

export function getWatchOptions(movie: MovieDetails): WatchOptions | null {
  return movie["watch/providers"].results[REGION] ?? null;
}

export function getProfileUrl(path: string | null, size = "h632") {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}

export function getPosterUrl(path: string | null, size = "w500") {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}

export function getBackdropUrl(path: string | null, size = "w1280") {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}

export function getLogoUrl(path: string | null, size = "w500") {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}
