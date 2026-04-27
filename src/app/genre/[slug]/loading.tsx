export default function Loading() {
  return (
    <div className="flex flex-col min-h-screen bg-theme animate-pulse">
      <div className="h-14 border-b border-[var(--border)] bg-surface" />
      <div className="px-4 md:px-8 py-8 max-w-[1200px] mx-auto w-full">
        <div className="h-3 w-48 bg-surface-2 rounded mb-6" />
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 bg-surface-2 rounded-lg" />
              <div className="h-9 w-40 bg-surface-2 rounded-lg" />
            </div>
            <div className="h-3 w-36 bg-surface-2 rounded" />
          </div>
          <div className="flex gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="w-12 h-7 bg-surface-2 rounded-lg" />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className="flex flex-col rounded-xl overflow-hidden bg-surface border border-[var(--border)]" style={{ animationDelay: `${i * 40}ms` }}>
              <div className="aspect-[2/3] bg-surface-2" />
              <div className="p-3 space-y-2">
                <div className="h-3 bg-surface-2 rounded w-4/5" />
                <div className="h-2 bg-surface-2 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
