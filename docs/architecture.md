# Architecture

## Project structure

```
src/
  app/
    layout.tsx               Fonts, metadata, header and footer
    page.tsx                 Home: slider, Released and Upcoming
    error.tsx                Shown when a page fails to load
    not-found.tsx            Shown for unknown pages and movies
    globals.css              Theme tokens and animations
    movies/[id]/page.tsx     Movie page
    movies/[id]/loading.tsx  Placeholder shown while a movie loads
  components/                UI components
  lib/
    tmdb.ts                  TMDB requests and image URLs
    utils.ts                 Dates, release status and formatting
  types/movie.ts             TMDB response types
```

Tests are in `__tests__/`, which mirrors `src/`. For example, `__tests__/lib/utils.test.ts` covers `src/lib/utils.ts`.

## Rendering

Pages are Server Components, so the TMDB key never reaches the browser. These components run on the client because they need browser features:

| Component | Why |
| --- | --- |
| `error.tsx` | Handles the retry button |
| `link-pending.tsx` | Shows a spinner on a poster while its page loads |
| `hero-slider.tsx` | Moves between slides and marks the current one |
| `trailer-button.tsx` | Opens the trailer. YouTube only loads after the click |
| `vhs-screen.tsx` | Draws the static on the "not found" page |
| `reveal.tsx` | Fades content in on scroll |
| `fade-image.tsx` | Fades images in once downloaded |

The home page is prerendered. Movie pages are rendered on request. `loading.tsx` lets Next.js prefetch their placeholder, so clicking a poster responds immediately.

## Data

All requests go through `fetchFromTMDB` in `src/lib/tmdb.ts`.

| Function | TMDB endpoint |
| --- | --- |
| `getReleasedMovies` | `/discover/movie`, US release up to today, two pages |
| `getUpcomingMovies` | `/discover/movie`, US release from tomorrow, three pages |
| `getMovieDetails` | `/movie/{id}`, with images, credits, videos, recommendations, release dates and watch providers |

### Released and upcoming

Dates are for the country set by `REGION` in `src/lib/tmdb.ts`, currently `US`. The same setting controls "Where to watch".

The release date is the first limited, theatrical or digital release in that country. Premieres and festivals don't count. On movie pages, a movie without a release there shows TMDB's main date instead, without the "(US)" label.

A movie is upcoming when its release date is after today, in UTC. Without a date, it is upcoming unless its TMDB status is `Released`. The rule lives in `isUpcoming` in `src/lib/utils.ts`.

Two TMDB behaviours to know about:

- `/movie/upcoming` includes movies that are already out, so it isn't used.
- `/discover/movie` also returns released movies with a later date still to come, such as a streaming release. `getUpcomingMovies` filters them out.

"More like this" uses TMDB's main date, because recommendations don't include US dates.

### Caching

Responses are cached for 6 hours (`revalidate: 21600`). On its release day, a movie can take up to that long to move from Upcoming to Released on the home page.

## Errors

- A 404 from TMDB, or an ID that isn't a number, shows the "not found" page.
- Any other TMDB failure throws a `TMDBError` and shows the error page with a retry button.
- Missing movies return HTTP 200, because the loading placeholder is sent before the result is known. Next.js adds a `noindex` tag so search engines skip them.
- The app doesn't start without `API_KEY`.
