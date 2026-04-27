import Link from 'next/link'

const CURRENT_YEAR = 2026

interface Props {
  years: number[]
  currentYear: number
  variant: 'sidebar' | 'horizontal'
}

function yearHref(year: number) {
  return year === CURRENT_YEAR ? '/' : `/${year}`
}

export default function YearNav({ years, currentYear, variant }: Props) {
  if (variant === 'sidebar') {
    return (
      <aside className="hidden lg:flex flex-col w-[72px] shrink-0 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto py-6 border-r border-[var(--border)]">
        <div className="px-3 mb-4">
          <span className="text-[10px] font-medium text-theme-3 uppercase tracking-widest">Year</span>
        </div>
        <nav className="flex flex-col gap-0.5 px-2">
          {years.map((year) => {
            const isActive = year === currentYear
            return (
              <Link
                key={year}
                href={yearHref(year)}
                className={`
                  flex items-center justify-center h-9 rounded-lg text-sm font-medium transition-all duration-150
                  ${isActive
                    ? 'bg-[var(--text-1)] text-[var(--bg)]'
                    : 'text-theme-3 hover:text-theme-1 hover:bg-surface-2'
                  }
                `}
              >
                {year}
              </Link>
            )
          })}
        </nav>
      </aside>
    )
  }

  return (
    <div className="lg:hidden mb-6 pt-4 -mx-4 px-4">
      <div className="year-scroll flex gap-1.5 overflow-x-auto pb-1">
        {years.map((year) => {
          const isActive = year === currentYear
          return (
            <Link
              key={year}
              href={yearHref(year)}
              className={`
                shrink-0 px-3 h-8 rounded-lg text-sm font-medium transition-all duration-150 flex items-center
                ${isActive
                  ? 'bg-[var(--text-1)] text-[var(--bg)]'
                  : 'bg-surface border border-[var(--border)] text-theme-3 hover:text-theme-1'
                }
              `}
            >
              {year}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
