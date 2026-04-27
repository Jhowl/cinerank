export default function Loading() {
  return (
    <div className="flex flex-col min-h-screen bg-theme animate-pulse">
      {/* Hero skeleton */}
      <div className="w-full h-[320px] md:h-[420px] bg-surface-2" />

      <div className="px-4 md:px-8 max-w-[1100px] mx-auto w-full -mt-44 relative z-10">
        <div className="flex gap-8 items-start">
          <div className="shrink-0 w-[200px] h-[300px] rounded-xl bg-surface-2" />
          <div className="flex-1 pt-4 space-y-4">
            <div className="h-4 w-48 bg-surface-2 rounded" />
            <div className="h-10 w-3/4 bg-surface-2 rounded-lg" />
            <div className="h-4 w-1/2 bg-surface-2 rounded" />
            <div className="flex gap-3 mt-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-24 h-16 bg-surface-2 rounded-xl" />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-2">
          <div className="h-3 w-24 bg-surface-2 rounded" />
          <div className="h-4 w-full bg-surface-2 rounded" />
          <div className="h-4 w-5/6 bg-surface-2 rounded" />
          <div className="h-4 w-4/6 bg-surface-2 rounded" />
        </div>

        <div className="mt-10">
          <div className="h-3 w-16 bg-surface-2 rounded mb-4" />
          <div className="grid grid-cols-6 gap-3">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-full bg-surface-2" />
                <div className="h-3 w-12 bg-surface-2 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
