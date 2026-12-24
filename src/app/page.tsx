import { Hero } from "@/components/hero";
import { HeroSlider } from "@/components/hero-slider";
import { MovieGrid } from "@/components/movie-grid";
import { SectionHeader } from "@/components/section-header";
import {
  getMovieDetails,
  getReleasedMovies,
  getUpcomingMovies,
  pickLogoPath,
  pickTrailerKey,
  REGION,
} from "@/lib/tmdb";

const FEATURED_COUNT = 5;

// Both counts fill every row of the 2, 3 and 6 column grid.
const RELEASED_COUNT = 18;
const UPCOMING_COUNT = 12;

export default async function HomePage() {
  const [released, upcoming] = await Promise.all([
    getReleasedMovies(),
    getUpcomingMovies(),
  ]);

  const featured = released
    .filter((movie) => movie.backdrop_path)
    .slice(0, FEATURED_COUNT);

  // Details are a bonus: without them, a slide shows the title as text and has
  // no trailer.
  const details = await Promise.all(
    featured.map((movie) =>
      getMovieDetails(String(movie.id)).catch(() => null),
    ),
  );

  const releasedMovies = released
    .filter((movie) => !featured.includes(movie))
    .slice(0, RELEASED_COUNT);

  const upcomingMovies = upcoming
    .slice(0, UPCOMING_COUNT)
    .sort((a, b) => a.release_date.localeCompare(b.release_date));

  return (
    <main>
      <h1 className="sr-only">Popular released and upcoming movies</h1>

      {featured.length ? (
        <HeroSlider titles={featured.map((movie) => movie.title)}>
          {featured.map((movie, index) => {
            const extra = details[index];

            return (
              <Hero
                key={movie.id}
                movie={movie}
                logoPath={extra && pickLogoPath(extra)}
                trailerKey={extra && pickTrailerKey(extra)}
                preload={index === 0}
              />
            );
          })}
        </HeroSlider>
      ) : null}

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 md:space-y-20 md:px-6 md:py-14">
        <section id="released" className="scroll-mt-24">
          <SectionHeader
            title="Released"
            description={`Out now in the ${REGION}, most popular first.`}
          />
          <MovieGrid movies={releasedMovies} />
        </section>

        <section id="upcoming" className="scroll-mt-24">
          <SectionHeader
            title="Upcoming"
            description={`Coming to the ${REGION}, soonest first.`}
          />
          <MovieGrid movies={upcomingMovies} />
        </section>
      </div>
    </main>
  );
}
