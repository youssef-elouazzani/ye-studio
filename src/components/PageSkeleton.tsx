export function PageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page content"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="skeleton-bar h-4 w-28 rounded bg-slate-200 dark:bg-slate-800 winter:bg-sky-300/15" />
      <div className="skeleton-bar mt-3 h-10 w-3/4 max-w-xl rounded-lg bg-slate-200 dark:bg-slate-800 winter:bg-sky-300/20" />
      <div className="skeleton-bar mt-3 h-5 w-2/3 max-w-lg rounded bg-slate-200 dark:bg-slate-800 winter:bg-sky-300/15" />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="surface-card overflow-hidden rounded-xl border p-0"
          >
            <div className="skeleton-bar aspect-[4/3] w-full bg-slate-200 dark:bg-slate-800 winter:bg-sky-300/15" />
            <div className="space-y-3 p-5">
              <div className="skeleton-bar h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-800 winter:bg-sky-300/15" />
              <div className="skeleton-bar h-5 w-4/5 rounded bg-slate-200 dark:bg-slate-800 winter:bg-sky-300/20" />
              <div className="skeleton-bar h-16 w-full rounded-lg bg-slate-200 dark:bg-slate-800 winter:bg-sky-300/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
