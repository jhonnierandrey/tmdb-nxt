import { Reveal } from "./reveal";

type SectionHeaderProps = {
  title: string;
  description?: string;
};

export function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <Reveal className="mb-6 md:mb-8">
      <h2 className="font-display text-5xl leading-none font-extrabold md:text-6xl">
        {title}
      </h2>

      {description ? (
        <p className="mt-2 text-neutral-300">{description}</p>
      ) : null}
    </Reveal>
  );
}
