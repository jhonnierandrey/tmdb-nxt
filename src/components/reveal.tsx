"use client";

import { useEffect, useRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
};

/**
 * Fades each direct child in, once, as it scrolls into view.
 *
 * Children are only hidden after hydration, and only while they are below the
 * screen. Content therefore never flickers, and stays visible without
 * JavaScript or when the visitor prefers reduced motion.
 */
export function Reveal({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = (Array.from(container.children) as HTMLElement[]).filter(
      (item) => item.getBoundingClientRect().top > window.innerHeight,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "shown";
          observer.unobserve(entry.target);
        }
      },
      // The huge top margin also reveals items that a fast scroll jumped past.
      { rootMargin: "100000px 0px -6% 0px" },
    );

    for (const item of items) {
      item.dataset.reveal = "hidden";
      observer.observe(item);
    }

    return () => {
      observer.disconnect();
      for (const item of items) delete item.dataset.reveal;
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
