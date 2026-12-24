import { getProfileUrl } from "@/lib/tmdb";
import { getInitials } from "@/lib/utils";
import type { CastMember } from "@/types/movie";
import { FadeImage } from "./fade-image";
import { PersonLink } from "./person-link";
import { Reveal } from "./reveal";
import { SectionHeader } from "./section-header";

// Fills every row of the 2, 3 and 6 column grid.
const CAST_COUNT = 12;

type Props = {
  cast: CastMember[];
};

export function CastList({ cast }: Props) {
  if (!cast.length) return null;

  const topBilled = [...cast]
    .sort((a, b) => a.order - b.order)
    .slice(0, CAST_COUNT);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6 md:pb-20">
      <SectionHeader
        title="Cast"
        description="Select a person to look them up on Google."
      />

      <Reveal className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
        {topBilled.map((person) => (
          <div key={person.id}>
            <PersonLink
              name={person.name}
              role="actor"
              className="group block rounded-lg transition duration-200 active:scale-[0.97] motion-safe:hover:-translate-y-0.5"
            >
              <Portrait person={person} />
              <span className="mt-3 block leading-snug font-semibold transition-colors group-hover:text-marquee">
                {person.name}
              </span>
              {person.character ? (
                <span className="mt-1 line-clamp-2 text-sm text-neutral-300">
                  {person.character}
                </span>
              ) : null}
            </PersonLink>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function Portrait({ person }: { person: CastMember }) {
  const photo = getProfileUrl(person.profile_path);

  return (
    <span className="relative block aspect-[4/5] overflow-hidden rounded-lg bg-neutral-800">
      {photo ? (
        <FadeImage
          src={photo}
          alt=""
          fill
          className="object-cover object-[50%_20%] transition duration-300 motion-safe:group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
        />
      ) : (
        <span
          aria-hidden
          className="flex h-full items-center justify-center font-display text-6xl font-extrabold text-neutral-400"
        >
          {getInitials(person.name)}
        </span>
      )}
    </span>
  );
}
