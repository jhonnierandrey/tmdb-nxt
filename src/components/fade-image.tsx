"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef } from "react";

/**
 * A next/image that fades in once it has downloaded. Lazy unless `preload` is
 * set.
 *
 * It is only hidden after hydration and while still loading, so cached images
 * appear at once and images still work without JavaScript.
 */
export function FadeImage({ alt, preload, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = ref.current;
    if (!image) return;

    if (image.complete) {
      image.dataset.image = "ready";
      return;
    }

    const show = () => {
      image.dataset.image = "loaded";
    };

    image.dataset.image = "loading";
    image.addEventListener("load", show, { once: true });
    image.addEventListener("error", show, { once: true });

    return () => {
      image.removeEventListener("load", show);
      image.removeEventListener("error", show);
    };
  }, []);

  return (
    <Image
      ref={ref}
      alt={alt}
      preload={preload}
      loading={preload ? undefined : "lazy"}
      {...props}
    />
  );
}
