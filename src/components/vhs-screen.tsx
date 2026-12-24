"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// Drawn small and scaled up, for chunky grain at little cost.
const WIDTH = 240;
const HEIGHT = 135;
const FRAME_MS = 70;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function drawStatic(context: CanvasRenderingContext2D, time: number) {
  const image = context.createImageData(WIDTH, HEIGHT);
  // A brighter band rolls down the screen, like a badly tracked tape.
  const band = ((time / 5000) % 1.3) * HEIGHT;

  for (let y = 0; y < HEIGHT; y++) {
    const inBand = Math.abs(y - band) < 7;
    const rowLight = Math.random() * 14;

    for (let x = 0; x < WIDTH; x++) {
      const i = (y * WIDTH + x) * 4;
      const light = rowLight + Math.random() * (inBand ? 150 : 72);
      image.data[i] = light + Math.random() * 12;
      image.data[i + 1] = light;
      image.data[i + 2] = light + Math.random() * 22;
      image.data[i + 3] = 255;
    }
  }

  context.putImageData(image, 0, 0);
}

type Props = {
  className?: string;
  children: React.ReactNode;
};

/** A worn VHS tape: static, scanlines and a pause button. */
export function VhsScreen({ className = "", children }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true,
  );
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reducedMotion;

  useEffect(() => {
    const context = canvasRef.current?.getContext("2d");
    if (!context) return;

    drawStatic(context, 1500);
    if (!playing) return;

    let frame = 0;
    let last = 0;
    const tick = (time: number) => {
      if (time - last >= FRAME_MS) {
        last = time;
        drawStatic(context, time);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [playing]);

  return (
    <div
      data-playing={playing}
      className={`vhs relative isolate overflow-hidden bg-neutral-900 ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        width={WIDTH}
        height={HEIGHT}
        className="absolute inset-0 -z-10 size-full [image-rendering:pixelated]"
      />
      <div aria-hidden className="vhs-scanlines absolute inset-0 -z-10" />

      <div className="mx-auto flex min-h-[inherit] max-w-7xl flex-col px-4 py-8 md:px-6 short:py-3">
        <div aria-hidden className="flex justify-between text-3xl md:text-4xl">
          <span>{playing ? "PLAY" : "PAUSE"}</span>
          <span>CH 404</span>
        </div>

        <div className="my-auto py-10 short:py-2">{children}</div>

        <button
          type="button"
          onClick={() => setChoice(!playing)}
          className="min-h-11 cursor-pointer self-start text-2xl underline-offset-4 hover:text-marquee hover:underline"
        >
          {playing ? "Pause static" : "Play static"}
        </button>
      </div>
    </div>
  );
}
