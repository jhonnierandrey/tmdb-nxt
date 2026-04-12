import { Hero } from "@/components/hero";
import { MovieGrid } from "@/components/movie-grid";
import { SectionHeader } from "@/components/section-header";
import { getPopularMovies } from "@/lib/tmdb";

export default async function HomePage() {
  const data = await getPopularMovies();
  const [featured, ...movies] = data.results;

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
        {featured ? <Hero movie={featured} /> : null}

        <section className="mt-10">
          <SectionHeader
            eyebrow="Browse"
            title="TMDB Popular Movies"
            description="A minimalist and modern way to explore what people are watching right now."
          />

          <MovieGrid movies={movies.length ? movies : data.results} />
        </section>
      </div>
    </main>
  );
}
