export default function Loading() {
  return (
    <main role="status" aria-label="Loading movie">
      <div className="skeleton h-[56vw] max-h-[68svh]" />

      <div className="relative mx-auto -mt-20 grid max-w-7xl grid-cols-[112px_1fr] gap-x-5 px-4 pb-16 md:-mt-48 md:grid-cols-[280px_1fr] md:gap-x-10 md:px-6 short:-mt-24 short:grid-cols-[160px_1fr]">
        <div className="aspect-[2/3] self-start rounded-lg bg-neutral-800" />
        <div className="space-y-4 self-end md:self-start">
          <div className="h-10 w-4/5 rounded bg-neutral-800 md:h-16" />
          <div className="h-5 w-3/5 rounded bg-neutral-800" />
        </div>
      </div>
    </main>
  );
}
