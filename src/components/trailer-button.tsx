"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** YouTube video ID. */
  videoKey: string;
  title: string;
  primary?: boolean;
};

/**
 * Plays a trailer in a dialog. Nothing is requested from YouTube until the
 * visitor opens it, and closing it stops the video.
 */
export function TrailerButton({ videoKey, title, primary = false }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={`inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-lg px-6 font-semibold transition active:scale-[0.97] ${
          primary
            ? "bg-marquee text-black hover:bg-amber-300"
            : "border border-white/40 bg-black/40 hover:border-white/70 hover:bg-black/70"
        }`}
      >
        <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 fill-current">
          <path d="M3 1.5v13l11-6.5z" />
        </svg>
        Watch trailer
      </button>

      {open ? (
        <dialog
          ref={dialogRef}
          aria-label={`${title} trailer`}
          onClose={() => setOpen(false)}
          // The dialog has no padding, so a click on it is on the backdrop.
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          className="m-auto w-[min(100vw-2rem,72rem,(100svh-9rem)*16/9)] max-w-none bg-transparent text-white backdrop:bg-black/85"
        >
          <div className="flex items-center justify-between gap-4 pb-2">
            <a
              href={`https://www.youtube.com/watch?v=${videoKey}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center underline decoration-white/30 underline-offset-4 transition hover:text-marquee"
            >
              Open on YouTube
            </a>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="min-h-11 cursor-pointer rounded-lg px-4 font-semibold transition hover:bg-white/15"
            >
              Close
            </button>
          </div>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1&rel=0`}
            title={`${title} trailer`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            className="aspect-video w-full rounded-lg bg-black"
          />
        </dialog>
      ) : null}
    </>
  );
}
