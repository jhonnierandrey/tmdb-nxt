import Image from "next/image";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  logoSrc?: string;
  logoAlt?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  logoSrc = "/icon-512.png",
  logoAlt = "Project logo",
}: SectionHeaderProps) {
  return (
    <div className="mb-6 md:mb-8">
      {eyebrow ? (
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
          {eyebrow}
        </p>
      ) : null}

      <div className="mt-2 flex items-center gap-3">
        <Image
          src={logoSrc}
          alt={logoAlt}
          width={36}
          height={36}
          className="h-9 w-9 rounded-xl border border-white/10 object-cover"
          priority
        />

        <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
          {title}
        </h2>
      </div>

      {description ? (
        <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-400 md:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
