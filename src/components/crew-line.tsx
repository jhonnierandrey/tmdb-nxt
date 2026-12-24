import type { CrewMember } from "@/types/movie";
import { PersonLink } from "./person-link";

type Props = {
  label: string;
  role: string;
  people: CrewMember[];
};

export function CrewLine({ label, role, people }: Props) {
  if (!people.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-4">
      <span className="text-neutral-300">{label}</span>
      {people.map((person) => (
        <PersonLink
          key={person.id}
          name={person.name}
          role={role}
          className="inline-flex min-h-11 items-center font-semibold underline decoration-white/30 underline-offset-4 transition hover:text-marquee hover:decoration-marquee"
        />
      ))}
    </div>
  );
}
