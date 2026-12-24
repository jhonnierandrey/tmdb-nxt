import { freezeDate } from "../freeze-date";
import type { MovieDetails } from "@/types/movie";

const originalFetch = global.fetch;
const fetchMock = jest.fn();

// The module reads API_KEY when it loads, so import it after stubbing.
async function loadModule() {
  jest.resetModules();
  return import("@/lib/tmdb");
}

function requestedUrl() {
  return new URL(fetchMock.mock.calls[0][0]);
}

beforeEach(() => {
  freezeDate(new Date("2026-12-24T12:00:00Z"));
  process.env.API_KEY = "test-key";
  global.fetch = fetchMock;
  fetchMock.mockReset();
  fetchMock.mockImplementation(async () =>
    Response.json({ results: [{ id: 1 }] }),
  );
});

afterEach(() => {
  jest.useRealTimers();
  global.fetch = originalFetch;
});

describe("movie lists", () => {
  const released = { id: 1, release_date: "2026-12-24" };
  const upcoming = { id: 2, release_date: "2026-12-25" };

  beforeEach(() => {
    fetchMock.mockImplementation(async () =>
      Response.json({ results: [released, upcoming] }),
    );
  });

  it("lists movies out in the US up to and including today", async () => {
    const { getReleasedMovies } = await loadModule();

    expect(await getReleasedMovies()).toEqual([released]);
    const { pathname, searchParams } = requestedUrl();
    expect(pathname).toBe("/3/discover/movie");
    expect(searchParams.get("region")).toBe("US");
    expect(searchParams.get("with_release_type")).toBe("2|3|4");
    expect(searchParams.get("release_date.lte")).toBe("2026-12-24");
    expect(searchParams.get("sort_by")).toBe("popularity.desc");
  });

  it("leaves released movies out of the upcoming list", async () => {
    const { getUpcomingMovies } = await loadModule();

    expect(await getUpcomingMovies()).toEqual([upcoming]);
    expect(requestedUrl().searchParams.get("release_date.gte")).toBe(
      "2026-12-25",
    );
  });

  it("joins pages without repeats", async () => {
    const page = (...ids: number[]) =>
      ids.map((id) => ({ id, release_date: "2020-01-01" }));
    const pages: Record<string, unknown[]> = { "1": page(1, 2), "2": page(2, 3) };
    fetchMock.mockImplementation(async (url: string) =>
      Response.json({ results: pages[new URL(url).searchParams.get("page")!] }),
    );
    const { getReleasedMovies } = await loadModule();

    const ids = (await getReleasedMovies()).map((movie) => movie.id);
    expect(ids).toEqual([1, 2, 3]);
  });
});

describe("errors", () => {
  it.each([404, 500])("reports a %s status", async (status) => {
    fetchMock.mockResolvedValue(new Response(null, { status }));
    const { getMovieDetails, TMDBError } = await loadModule();

    const error = await getMovieDetails("1").catch((reason) => reason);
    expect(error).toBeInstanceOf(TMDBError);
    expect(error.status).toBe(status);
  });

  it("fails at startup without an API key", async () => {
    process.env.API_KEY = "";
    await expect(loadModule()).rejects.toThrow("Missing API_KEY");
  });
});

describe("pickLogoPath", () => {
  const withLogos = (logos: MovieDetails["images"]["logos"]) =>
    ({ images: { logos } }) as MovieDetails;

  it("picks the best-rated English logo that isn't an SVG", async () => {
    const { pickLogoPath } = await loadModule();

    expect(
      pickLogoPath(
        withLogos([
          { file_path: "/low.png", iso_639_1: "en", vote_average: 3 },
          { file_path: "/best.png", iso_639_1: "en", vote_average: 7 },
          { file_path: "/vector.svg", iso_639_1: "en", vote_average: 9 },
          { file_path: "/textless.png", iso_639_1: null, vote_average: 10 },
        ]),
      ),
    ).toBe("/best.png");
  });

  it("returns null when no logo fits", async () => {
    const { pickLogoPath } = await loadModule();
    expect(pickLogoPath(withLogos([]))).toBeNull();
  });
});

describe("pickCrew", () => {
  it("picks people by job and lists each of them once", async () => {
    const { pickCrew } = await loadModule();
    const movie = {
      credits: {
        cast: [],
        crew: [
          { id: 1, name: "A", job: "Director" },
          { id: 1, name: "A", job: "Screenplay" },
          { id: 1, name: "A", job: "Writer" },
          { id: 2, name: "B", job: "Writer" },
          { id: 3, name: "C", job: "Editor" },
        ],
      },
    } as unknown as MovieDetails;

    const names = (jobs: string[]) =>
      pickCrew(movie, jobs).map((person) => person.name);
    expect(names(["Director"])).toEqual(["A"]);
    expect(names(["Writer", "Screenplay"])).toEqual(["A", "B"]);
  });
});

describe("getRegionalRelease", () => {
  const withDates = (
    iso_3166_1: string,
    release_dates: { release_date: string; type: number }[],
  ) =>
    ({
      release_date: "2026-12-15",
      release_dates: { results: [{ iso_3166_1, release_dates }] },
    }) as unknown as MovieDetails;

  it("uses the first US release and ignores premieres", async () => {
    const { getRegionalRelease } = await loadModule();
    const movie = withDates("US", [
      { type: 4, release_date: "2027-02-01T00:00:00.000Z" },
      { type: 3, release_date: "2026-12-18T00:00:00.000Z" },
      { type: 1, release_date: "2026-12-02T00:00:00.000Z" },
    ]);

    expect(getRegionalRelease(movie)).toEqual({
      date: "2026-12-18",
      isRegional: true,
    });
  });

  it("falls back to the main date without a US release", async () => {
    const { getRegionalRelease } = await loadModule();
    const movie = withDates("FR", [
      { type: 3, release_date: "2026-12-20T00:00:00.000Z" },
    ]);

    expect(getRegionalRelease(movie)).toEqual({
      date: "2026-12-15",
      isRegional: false,
    });
  });
});

describe("pickTrailerKey", () => {
  const video = (key: string, overrides = {}) => ({
    key,
    site: "YouTube",
    type: "Trailer",
    official: true,
    published_at: "2026-01-01T00:00:00.000Z",
    ...overrides,
  });
  const withVideos = (...results: unknown[]) =>
    ({ videos: { results } }) as unknown as MovieDetails;

  it("picks the newest official YouTube trailer", async () => {
    const { pickTrailerKey } = await loadModule();
    const later = { published_at: "2026-11-01T00:00:00.000Z" };

    expect(
      pickTrailerKey(
        withVideos(
          video("old"),
          video("new", { published_at: "2026-06-01T00:00:00.000Z" }),
          video("fan", { ...later, official: false }),
          video("teaser", { ...later, type: "Teaser" }),
          video("vimeo", { ...later, site: "Vimeo" }),
        ),
      ),
    ).toBe("new");
  });

  it("returns null without a trailer", async () => {
    const { pickTrailerKey } = await loadModule();
    expect(pickTrailerKey(withVideos())).toBeNull();
  });
});

describe("pickSimilarMovies", () => {
  it("keeps released movies with a poster, up to the limit", async () => {
    const { pickSimilarMovies } = await loadModule();
    const item = (id: number, overrides = {}) => ({
      id,
      poster_path: "/poster.jpg",
      release_date: "2020-01-01",
      adult: false,
      ...overrides,
    });
    const movie = {
      recommendations: {
        results: [
          item(1, { poster_path: null }),
          item(2, { release_date: "2027-05-01" }),
          item(3),
          item(4),
          item(5),
        ],
      },
    } as unknown as MovieDetails;

    expect(pickSimilarMovies(movie, 2).map(({ id }) => id)).toEqual([3, 4]);
  });
});
