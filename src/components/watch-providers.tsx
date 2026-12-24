import { getLogoUrl } from "@/lib/tmdb";
import type { WatchOptions } from "@/types/movie";
import { FadeImage } from "./fade-image";
import { SectionHeader } from "./section-header";

const GROUPS = [
  { key: "flatrate", label: "Stream" },
  { key: "free", label: "Free" },
  { key: "ads", label: "With ads" },
  { key: "rent", label: "Rent" },
  { key: "buy", label: "Buy" },
] as const;

type Props = {
  options: WatchOptions | null;
  region: string;
};

/** Where a movie can be watched. TMDB requires the credit to JustWatch. */
export function WatchProviders({ options, region }: Props) {
  const groups = GROUPS.flatMap(({ key, label }) => {
    const providers = options?.[key];
    return providers?.length ? [{ label, providers }] : [];
  });

  if (!options || !groups.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6 md:pb-20">
      <SectionHeader
        title="Where to watch"
        description={`Available in the ${region}. Data from JustWatch.`}
      />

      <dl className="space-y-5">
        {groups.map(({ label, providers }) => (
          <div key={label} className="md:grid md:grid-cols-[7rem_1fr]">
            <dt className="mb-2 font-semibold md:mb-0 md:leading-11">
              {label}
            </dt>
            <dd className="grid grid-cols-2 gap-x-4 gap-y-3 md:flex md:flex-wrap md:gap-x-6">
              {providers.map((provider) => (
                <span
                  key={provider.provider_id}
                  className="flex items-center gap-3 text-sm leading-tight text-neutral-200 md:text-base"
                >
                  <FadeImage
                    src={getLogoUrl(provider.logo_path, "w92")!}
                    alt=""
                    width={44}
                    height={44}
                    className="size-10 shrink-0 rounded-lg bg-neutral-800 md:size-11"
                  />
                  {provider.provider_name}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <a
        href={options.link}
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-flex min-h-11 items-center font-semibold underline decoration-white/30 underline-offset-4 transition hover:text-marquee hover:decoration-marquee"
      >
        See links to watch on TMDB
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </section>
  );
}
