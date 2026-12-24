import { freezeDate } from "../freeze-date";
import { renderToStaticMarkup } from "react-dom/server";
import { MovieCard } from "@/components/movie-card";
import type { Movie } from "@/types/movie";

const movie: Movie = {
  id: 7,
  title: "Example",
  original_title: "Example",
  overview: "",
  poster_path: "/poster.jpg",
  backdrop_path: null,
  release_date: "2026-07-15",
  original_language: "en",
  popularity: 1,
  vote_average: 8.04,
  vote_count: 100,
  adult: false,
  video: false,
  genre_ids: [],
};

function render(overrides: Partial<Movie> = {}) {
  return renderToStaticMarkup(<MovieCard movie={{ ...movie, ...overrides }} />);
}

beforeEach(() => {
  freezeDate(new Date("2026-12-24T12:00:00Z"));
});

afterEach(() => {
  jest.useRealTimers();
});

it("shows the year and rating of a released movie", () => {
  const html = render();
  expect(html).toContain('href="/movies/7"');
  expect(html).toContain("2026");
  expect(html).toContain("8.0");
  expect(html).not.toContain("Jul 15");
});

it("shows the release date, not a rating, for an upcoming movie", () => {
  const html = render({ release_date: "2027-01-13", vote_average: 9.5 });
  expect(html).toContain("Jan 13, 2027");
  expect(html).not.toContain("9.5");
});

it("does not show 0.0 for a released movie without votes", () => {
  const html = render({ vote_average: 0, vote_count: 0 });
  expect(html).toContain("No ratings yet");
  expect(html).not.toContain("0.0");
});

it("lazy-loads the poster and handles a missing one", () => {
  expect(render()).toContain('loading="lazy"');
  expect(render({ poster_path: null })).toContain("No poster available");
});
