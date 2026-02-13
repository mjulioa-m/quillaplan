export default function PlanLoading() {
  return (
    <div className="min-h-screen flex flex-col w-full bg-[#fefdfb] dark:bg-stone-950 overflow-x-hidden mx-auto max-w-[450px] md:max-w-[680px] md:px-6 md:rounded-3xl md:my-6 animate-pulse">
      {/* Hero skeleton */}
      <div className="relative aspect-[4/3] w-full bg-amber-100/50 dark:bg-stone-800" />
      {/* Content skeleton */}
      <div className="flex-1 px-4 md:px-6 -mt-1">
        <div className="rounded-t-3xl bg-white/95 dark:bg-stone-900/95 border border-b-0 border-amber-100 dark:border-stone-800 pt-6 pb-8 px-5 md:px-6">
          <div className="h-5 w-24 rounded-full bg-amber-200/60 dark:bg-stone-700 mb-4" />
          <div className="space-y-2 mb-8">
            <div className="h-4 w-full rounded bg-amber-100/80 dark:bg-stone-700" />
            <div className="h-4 w-full rounded bg-amber-100/80 dark:bg-stone-700" />
            <div className="h-4 w-3/4 rounded bg-amber-100/80 dark:bg-stone-700" />
          </div>
          <div className="h-5 w-40 rounded-full bg-amber-200/60 dark:bg-stone-700 mb-4" />
          <div className="grid gap-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-2xl bg-amber-50/80 dark:bg-stone-800/80 border border-amber-100/80 dark:border-stone-700 p-4"
              >
                <div className="h-11 w-11 shrink-0 rounded-xl bg-amber-200/60 dark:bg-stone-700" />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="h-3 w-16 rounded bg-amber-200/60 dark:bg-stone-600" />
                  <div className="h-4 w-full rounded bg-amber-100/80 dark:bg-stone-600" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
