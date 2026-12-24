import { FadeImage } from "./fade-image";

type Props = {
  src: string | null;
  preload?: boolean;
  className?: string;
};

/**
 * Fills its container with a backdrop, over a shimmer while it loads. It moves
 * slower than the page on scroll, so the container must hide its overflow.
 */
export function HeroBackdrop({ src, preload, className = "" }: Props) {
  if (!src) return <div className="absolute inset-0 bg-neutral-900" />;

  return (
    <div className="parallax-back absolute inset-0">
      <div aria-hidden className="skeleton absolute inset-0" />
      <FadeImage
        src={src}
        alt=""
        fill
        preload={preload}
        className={`object-cover ${className}`}
        sizes="100vw"
      />
    </div>
  );
}
