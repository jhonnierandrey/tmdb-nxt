# Contributing

## Workflow

1. Branch from the latest `main`, named `<type>/<short-description>`, for example `fix/release-date`.
2. Make the change and add or update tests.
3. Run the checks below.
4. Update `CHANGELOG.md`, and the README or `docs/` if they are affected.
5. Open a pull request into `main`.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/), for example `fix: show the correct release date`.

## Checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm audit
```

## Tests

Tests use [Jest](https://jestjs.io/) and are in `__tests__/`, which mirrors `src/`. Don't place them next to the source files.

They run without a network connection or a real API key, in a time zone behind UTC to catch dates that shift by a day. Use `freezeDate` from `__tests__/freeze-date.ts` when the result depends on today, and replace `fetch` with a mock when testing TMDB requests.

Scroll and image animations need a real browser, so check them by hand, including with reduced motion turned on.

## Releases

The project follows [Semantic Versioning](https://semver.org/).

1. Run `npm version <major|minor|patch> --no-git-tag-version`. This updates `package.json` and `package-lock.json` together.
2. In `CHANGELOG.md`, move the entries under `[Unreleased]` to a new version heading with today's date.
