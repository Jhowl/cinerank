import Link from 'next/link'

const CURRENT_YEAR = 2026

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] mt-16">
      <div className="px-4 md:px-8 py-8 max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-md bg-[var(--text-1)] flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="1" width="5" height="12" rx="1" fill="var(--bg)" />
                  <rect x="8" y="4" width="5" height="9" rx="1" fill="var(--bg)" />
                </svg>
              </div>
              <span className="font-semibold text-theme-1 text-sm">CineRank</span>
            </Link>
            <p className="text-xs text-theme-3 max-w-xs leading-relaxed">
              Top movies ranked by Box Office, IMDb, and Rotten Tomatoes.
              Data refreshes every hour.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 text-xs">
            <div>
              <p className="text-[10px] font-medium text-theme-3 uppercase tracking-wider mb-2">Years</p>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 max-w-[180px]">
                {[CURRENT_YEAR, CURRENT_YEAR - 1, CURRENT_YEAR - 2, CURRENT_YEAR - 3, CURRENT_YEAR - 4].map((y) => (
                  <Link
                    key={y}
                    href={y === CURRENT_YEAR ? '/' : `/${y}`}
                    className="text-theme-2 hover:text-theme-1 transition-colors"
                  >
                    {y}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-medium text-theme-3 uppercase tracking-wider mb-2">Data</p>
              <div className="flex flex-col gap-1.5">
                <a
                  href="https://www.themoviedb.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-theme-2 hover:text-theme-1 transition-colors"
                >
                  The Movie Database
                </a>
                <a
                  href="https://www.omdbapi.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-theme-2 hover:text-theme-1 transition-colors"
                >
                  Open Movie Database
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[11px] text-theme-3">
            © {new Date().getFullYear()} CineRank. Ratings and scores from TMDB & OMDB.
          </p>
          <p className="text-[11px] text-theme-3">
            Not affiliated with IMDb, Rotten Tomatoes, or any studio.
          </p>
        </div>
      </div>
    </footer>
  )
}
