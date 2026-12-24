# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.0] - 2026-12-24

### Added

- Separate Released and Upcoming sections, with release dates shown on upcoming movies.
- Header with links to both sections on every page.
- Loading skeleton for movie pages and a pending state on the clicked poster.
- Home page slider with the five most popular released movies, moved by swipe, arrows or dots.
- Trailers on the home slider and movie pages, played in a dialog.
- "Where to watch" on movie pages, with US streaming, rental and purchase options from JustWatch.
- Similar movies on movie pages.
- Parallax effect on hero artwork, turned off for reduced motion.
- Shimmer placeholder while hero images load.
- Error page with a retry button.
- "Not found" page styled as a worn VHS tape, with a button to pause the static.
- TMDB logo and required notice in the footer.
- Genres, vote count and release status on movie pages.
- Cast, director and writers on movie pages, each linked to a Google search.
- Page titles, descriptions and share images for each movie.
- Gentle fade-in for content on scroll and for images as they load, turned off for reduced motion.
- Tests with Jest, plus `test`, `test:watch` and `typecheck` scripts.
- Documentation for architecture, design and contributing.
- `.env.example`.

### Changed

- Release dates are now US dates. Before, they could belong to another country.
- Full-width home hero with brighter artwork and each movie's own title logo.
- Redesigned movie pages, poster grid, typography and accent colour.
- Movie titles can use two lines instead of being cut off after one.
- Updated Next.js to 16.5.3 and refreshed the other dependencies.
- Rewrote the README.

### Fixed

- Pages now fit phones held sideways, and footer links are easier to tap.
- TMDB outages no longer show movie pages as "not found".
- Movies without votes no longer show a rating of 0.0.
- Release dates no longer shift by a day depending on the server's time zone.
- The setup instructions now name the correct environment variable, `API_KEY`.

### Security

- Fixed 1 critical and 2 high severity vulnerabilities in Next.js and its dependencies `postcss` and `sharp`.
