"use client";

import { Children, useRef, useState } from "react";

type Props = {
  /** One title per slide, used to label the controls. */
  titles: string[];
  children: React.ReactNode;
};

const arrowClass =
  "hidden size-11 cursor-pointer items-center justify-center rounded-lg bg-black/50 transition hover:bg-black/80 hover:text-marquee active:scale-[0.95] md:inline-flex";

/**
 * A row of full-width slides. Swiping and scrolling are native, so slides stay
 * reachable without JavaScript. It never advances by itself.
 */
export function HeroSlider({ titles, children }: Props) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    track.scrollTo({
      left: ((index + titles.length) % titles.length) * track.clientWidth,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  function handleScroll() {
    const track = trackRef.current;
    if (track) setActive(Math.round(track.scrollLeft / track.clientWidth));
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Popular movies"
      className="relative"
    >
      <ul
        ref={trackRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]"
      >
        {Children.map(children, (slide) => (
          <li className="w-full shrink-0 snap-start snap-always">{slide}</li>
        ))}
      </ul>

      {titles.length > 1 ? (
        <div className="parallax-front pointer-events-none absolute inset-x-0 bottom-4 md:bottom-14 short:bottom-6">
          <div className="mx-auto flex max-w-7xl items-center px-2 *:pointer-events-auto md:justify-end md:px-6 short:justify-end">
            <button
              type="button"
              aria-label="Previous movie"
              onClick={() => goTo(active - 1)}
              className={arrowClass}
            >
              <Chevron className="rotate-180" />
            </button>

            {titles.map((title, index) => (
              <button
                key={title + index}
                type="button"
                aria-label={`Show ${title}`}
                aria-current={index === active}
                onClick={() => goTo(index)}
                className="group flex size-11 cursor-pointer items-center justify-center"
              >
                <span className="h-1 w-7 rounded-full bg-white/40 transition group-hover:bg-white group-aria-[current=true]:bg-marquee" />
              </button>
            ))}

            <button
              type="button"
              aria-label="Next movie"
              onClick={() => goTo(active + 1)}
              className={arrowClass}
            >
              <Chevron />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={`size-6 fill-none stroke-current stroke-2 ${className}`}
    >
      <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
