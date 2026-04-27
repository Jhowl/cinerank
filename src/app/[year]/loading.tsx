export default function Loading() {
  return (
    <div className="flex min-h-screen bg-theme">
      <aside className="hidden lg:flex w-[72px] shrink-0 border-r border-[var(--border)]" />
      <div className="flex-1 px-4 md:px-8 py-8 max-w-[1400px] mx-auto w-full">
        <div className="mb-10">
          <div className="h-10 w-32 bg-surface-2 rounded-lg animate-pulse mb-3" />
          <div className="h-4 w-64 bg-surface-2 rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {Array.from({ length: 3 }).map((_, col) => (
            <div key={col}>
              <div className="h-6 w-36 bg-surface-2 rounded animate-pulse mb-5" />
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="flex gap-3 p-3 mb-2 bg-surface rounded-xl animate-pulse"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="w-7 h-7 bg-surface-2 rounded shrink-0" />
                  <div className="w-[58px] h-[87px] bg-surface-2 rounded-lg shrink-0" />
                  <div className="flex-1 space-y-2 pt-1">
                    <div className="h-4 bg-surface-2 rounded w-3/4" />
                    <div className="h-3 bg-surface-2 rounded w-1/2" />
                    <div className="h-5 bg-surface-2 rounded w-1/3 mt-3" />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
