import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
import CompareDialog from './CompareDialog'

interface Props {
  activeYear?: number
}

export default function SiteHeader({ activeYear = 2026 }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] header-blur backdrop-blur-sm">
      <div className="px-4 md:px-8 h-14 flex items-center justify-between max-w-[1400px] mx-auto gap-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-7 h-7 rounded-lg bg-[var(--text-1)] flex items-center justify-center transition-colors">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="1" width="5" height="12" rx="1" fill="var(--bg)" />
              <rect x="8" y="4" width="5" height="9" rx="1" fill="var(--bg)" />
            </svg>
          </div>
          <span className="font-semibold text-theme-1 tracking-tight text-sm">CineRank</span>
        </Link>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Genres nav link */}
          <Link
            href="/genre"
            className="hidden sm:flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium text-theme-3 hover:text-theme-1 hover:bg-surface-2 transition-colors"
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
              <rect x="7" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
              <rect x="1" y="7" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
              <rect x="7" y="7" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
            </svg>
            Genres
          </Link>
          <CompareDialog activeYear={activeYear} />
          <ThemeToggle />

          <div className="hidden sm:flex items-center gap-1 text-xs text-theme-3 ml-1">
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-theme-2 transition-colors px-1"
            >
              TMDB
            </a>
            <span className="text-[var(--border-2)]">·</span>
            <a
              href="https://www.omdbapi.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-theme-2 transition-colors px-1"
            >
              OMDB
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
