# TMDB Explorer

A movie browser built with Next.js and [The Movie Database (TMDB)](https://www.themoviedb.org/) API. It shows popular movies that are already released separately from those still to come, with a detail page for each.

## Features

- Slider with the five most popular released movies
- Released movies, most popular first, with their rating
- Upcoming movies, soonest first, with their release date
- Movie pages with release status, rating, genres, runtime and overview
- Cast, director and writers, each linked to a Google search
- Trailers, where to watch in the US, and similar movies
- US release dates
- Parallax hero artwork
- Lazy-loaded images and a gentle fade-in on scroll, turned off for visitors who prefer reduced motion
- Loading placeholders, an error page with retry, and a VHS-style "not found" page
- Server-side data fetching, cached for 6 hours
- Responsive layout

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- Jest

## Requirements

- Node.js 20.9 or newer (Node.js 20, 22, 24 or later)
- A free [TMDB API key](https://www.themoviedb.org/settings/api)
- Internet access when building, for TMDB data and Google Fonts

## Getting started

```bash
git clone https://github.com/jhonnierandrey/tmdb-nxt.git
cd tmdb-nxt
npm install
cp .env.example .env.local
```

Add your API key to `.env.local`, then start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Name | Required | Description |
| --- | --- | --- |
| `API_KEY` | Yes | TMDB API key (v3 auth). Only used on the server. |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm test` | Run the tests once |
| `npm run test:watch` | Run the tests on every change |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check types |

## Documentation

- [Architecture](docs/architecture.md): project structure, data flow, caching and error handling
- [Design](docs/design.md): colours, typography, motion and accessibility
- [Contributing](docs/contributing.md): workflow, tests and releases
- [Changelog](CHANGELOG.md)

## Deployment

The app runs on any host that supports Next.js, such as [Vercel](https://vercel.com/new). Set `API_KEY` in the host's environment before building.

## Credits

Data and images come from TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB. Data on where to watch comes from [JustWatch](https://www.justwatch.com/).

## License

This project is for educational and personal use. TMDB data is subject to TMDB's terms of use.
