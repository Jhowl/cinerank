import { getMoviesForYear, buildLists } from '@/lib/movies'
import { movieSlug } from '@/lib/slugs'
import YearNav from './YearNav'
import MovieList from './MovieList'
import SiteHeader from './SiteHeader'
import Footer from './Footer'
import JsonLd from './JsonLd'

const CURRENT_YEAR = 2026
const FIRST_YEAR = 2010

interface Props {
  year: number
}

export default async function YearPageContent({ year }: Props) {
  const movies = await getMoviesForYear(year)
  const { boxOfficeList, imdbList, rtList } = buildLists(movies, 25)

  const years = Array.from(
    { length: CURRENT_YEAR - FIRST_YEAR + 1 },
    (_, i) => CURRENT_YEAR - i
  )

  const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? ''

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Top Movies of ${year}`,
    description: `Best movies of ${year} ranked by Box Office revenue, IMDb rating, and Rotten Tomatoes score.`,
    url: year === CURRENT_YEAR ? BASE : `${BASE}/${year}`,
    numberOfItems: boxOfficeList.length,
    itemListElement: boxOfficeList.slice(0, 10).map((m, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: m.title,
      url: `${BASE}/movie/${movieSlug(m.title, m.id)}`,
    })),
  }

  return (
    <div className="flex flex-col min-h-screen bg-theme">
      <JsonLd data={jsonLd} />
      <div className="flex flex-1">
        {/* Desktop sidebar */}
        <YearNav years={years} currentYear={year} variant="sidebar" />

        {/* Main */}
        <div className="flex flex-col flex-1 min-w-0">
          <SiteHeader activeYear={year} />

          <main className="flex-1 px-4 md:px-8 pb-4 max-w-[1400px] mx-auto w-full">
            {/* Mobile year nav */}
            <YearNav years={years} currentYear={year} variant="horizontal" />

            {/* Year heading */}
            <div className="mb-8 mt-4">
              <div className="flex items-baseline gap-3">
                <h1 className="text-4xl font-semibold tracking-tight text-theme-1">
                  {year}
                </h1>
                <span className="text-theme-3 text-sm">
                  {movies.length} movies tracked
                </span>
              </div>
              <p className="text-theme-3 text-sm mt-1">
                Ranked by Box Office revenue · IMDb rating · Rotten Tomatoes score
              </p>
            </div>

            {/* Three lists */}
            {movies.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="text-5xl mb-4">🎬</div>
                <h2 className="text-xl font-medium text-theme-2 mb-2">No data yet for {year}</h2>
                <p className="text-theme-3 text-sm max-w-xs">
                  Movie data for this year isn&apos;t available yet. Try another year.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8">
                <MovieList
                  title="Box Office"
                  badge="Revenue"
                  accentClass="text-amber-500"
                  badgeClass="bg-amber-500/10 text-amber-500 border-amber-500/20"
                  movies={boxOfficeList}
                  metric="revenue"
                />
                <MovieList
                  title="IMDb Rating"
                  badge="IMDb"
                  accentClass="text-blue-400"
                  badgeClass="bg-blue-400/10 text-blue-400 border-blue-400/20"
                  movies={imdbList}
                  metric="imdb"
                />
                <MovieList
                  title="Rotten Tomatoes"
                  badge="RT Score"
                  accentClass="text-red-400"
                  badgeClass="bg-red-400/10 text-red-400 border-red-400/20"
                  movies={rtList}
                  metric="rt"
                />
              </div>
            )}
          </main>

          <Footer />
        </div>
      </div>
    </div>
  )
}
