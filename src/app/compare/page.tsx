import type { Metadata } from 'next'
import { getMoviesForYear, buildLists } from '@/lib/movies'
import SiteHeader from '@/components/SiteHeader'
import MovieList from '@/components/MovieList'
import Footer from '@/components/Footer'
import Link from 'next/link'

interface Props {
  searchParams: { a?: string; b?: string }
}

const CURRENT_YEAR = 2026
const FIRST_YEAR = 2010

function validYear(v: string | undefined): number | null {
  if (!v) return null
  const n = parseInt(v, 10)
  return isNaN(n) || n < FIRST_YEAR || n > CURRENT_YEAR ? null : n
}

function yearHref(year: number) {
  return year === CURRENT_YEAR ? '/' : `/${year}`
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const a = validYear(searchParams.a) ?? CURRENT_YEAR
  const b = validYear(searchParams.b) ?? CURRENT_YEAR - 1
  return {
    title: `Compare ${a} vs ${b} — CineRank`,
    description: `Side-by-side movie rankings for ${a} and ${b} by Box Office, IMDb, and Rotten Tomatoes.`,
  }
}

export default async function ComparePage({ searchParams }: Props) {
  const yearA = validYear(searchParams.a) ?? CURRENT_YEAR
  const yearB = validYear(searchParams.b) ?? CURRENT_YEAR - 1

  const [moviesA, moviesB] = await Promise.all([
    getMoviesForYear(yearA),
    getMoviesForYear(yearB),
  ])

  const listsA = buildLists(moviesA, 10)
  const listsB = buildLists(moviesB, 10)

  return (
    <div className="flex flex-col min-h-screen bg-theme">
      <SiteHeader activeYear={yearA} />

      <main className="flex-1 px-4 md:px-8 py-8 max-w-[1400px] mx-auto w-full">
        {/* Heading */}
        <div className="mb-8">
          <div className="flex items-center gap-3 flex-wrap">
            <Link href={yearHref(yearA)} className="text-3xl font-semibold text-theme-1 hover:underline underline-offset-4">
              {yearA}
            </Link>
            <span className="text-theme-3 text-lg font-light">vs</span>
            <Link href={yearHref(yearB)} className="text-3xl font-semibold text-theme-1 hover:underline underline-offset-4">
              {yearB}
            </Link>
          </div>
          <p className="text-theme-3 text-sm mt-1">Top 10 per metric, side by side</p>
        </div>

        {/* Three metric sections */}
        <div className="space-y-10">
          {/* Box Office */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-amber-500">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1v12M4 4.5c0-1.1.9-2 2-2h2a2 2 0 110 4H6a2 2 0 100 4h2a2 2 0 002-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <h2 className="font-semibold text-theme-1 text-[15px]">Box Office</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-medium text-theme-3 mb-3 uppercase tracking-wider">{yearA}</p>
                <MovieList title="" badge="Revenue" accentClass="text-amber-500" badgeClass="bg-amber-500/10 text-amber-500 border-amber-500/20" movies={listsA.boxOfficeList} metric="revenue" />
              </div>
              <div>
                <p className="text-xs font-medium text-theme-3 mb-3 uppercase tracking-wider">{yearB}</p>
                <MovieList title="" badge="Revenue" accentClass="text-amber-500" badgeClass="bg-amber-500/10 text-amber-500 border-amber-500/20" movies={listsB.boxOfficeList} metric="revenue" />
              </div>
            </div>
          </section>

          <div className="border-t border-[var(--border)]" />

          {/* IMDb */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-blue-400">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <polygon points="7,1.5 8.8,5.2 13,5.7 10,8.6 10.7,12.7 7,10.7 3.3,12.7 4,8.6 1,5.7 5.2,5.2" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" fill="none"/>
                </svg>
              </span>
              <h2 className="font-semibold text-theme-1 text-[15px]">IMDb Rating</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-medium text-theme-3 mb-3 uppercase tracking-wider">{yearA}</p>
                <MovieList title="" badge="IMDb" accentClass="text-blue-400" badgeClass="bg-blue-400/10 text-blue-400 border-blue-400/20" movies={listsA.imdbList} metric="imdb" />
              </div>
              <div>
                <p className="text-xs font-medium text-theme-3 mb-3 uppercase tracking-wider">{yearB}</p>
                <MovieList title="" badge="IMDb" accentClass="text-blue-400" badgeClass="bg-blue-400/10 text-blue-400 border-blue-400/20" movies={listsB.imdbList} metric="imdb" />
              </div>
            </div>
          </section>

          <div className="border-t border-[var(--border)]" />

          {/* RT */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-red-400">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M5 9s.5-4 4-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
              </span>
              <h2 className="font-semibold text-theme-1 text-[15px]">Rotten Tomatoes</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-medium text-theme-3 mb-3 uppercase tracking-wider">{yearA}</p>
                <MovieList title="" badge="RT Score" accentClass="text-red-400" badgeClass="bg-red-400/10 text-red-400 border-red-400/20" movies={listsA.rtList} metric="rt" />
              </div>
              <div>
                <p className="text-xs font-medium text-theme-3 mb-3 uppercase tracking-wider">{yearB}</p>
                <MovieList title="" badge="RT Score" accentClass="text-red-400" badgeClass="bg-red-400/10 text-red-400 border-red-400/20" movies={listsB.rtList} metric="rt" />
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
