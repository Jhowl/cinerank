import Link from 'next/link'
import { getMoviesByGenre } from '@/lib/movies'
import { getGenreBySlug } from '@/lib/genres'
import { movieSlug } from '@/lib/slugs'
import SiteHeader from './SiteHeader'
import Footer from './Footer'
import MovieGridCard from './MovieGridCard'
import JsonLd from './JsonLd'

const CURRENT_YEAR = 2026
const FIRST_YEAR = 2010

interface Props {
  genreSlug: string
  year: number
}

function yearHref(genreSlug: string, year: number) {
  return year === CURRENT_YEAR ? `/genre/${genreSlug}` : `/genre/${genreSlug}/${year}`
}

export default async function GenrePageContent({ genreSlug, year }: Props) {
  const genre = getGenreBySlug(genreSlug)
  if (!genre) return null

  const movies = await getMoviesByGenre(genreSlug, year)
  const years = Array.from({ length: CURRENT_YEAR - FIRST_YEAR + 1 }, (_, i) => CURRENT_YEAR - i)

  // Sort by IMDb rating for genre pages
  const sorted = [...movies]
    .filter((m) => m.imdbRating !== null && m.imdbRating > 0)
    .sort((a, b) => (b.imdbRating ?? 0) - (a.imdbRating ?? 0))

  // Also gather movies without IMDb that have RT scores
  const withoutImdb = movies.filter(
    (m) => (m.imdbRating === null || m.imdbRating === 0) && m.rottenTomatoesScore !== null
  )

  const allMovies = [...sorted, ...withoutImdb]

  const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? ''
  const canonicalUrl = year === CURRENT_YEAR ? `${BASE}/genre/${genreSlug}` : `${BASE}/genre/${genreSlug}/${year}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Best ${genre.name} Movies of ${year}`,
    description: `Top-rated ${genre.name} movies of ${year} ranked by IMDb and Rotten Tomatoes.`,
    url: canonicalUrl,
    numberOfItems: allMovies.length,
    itemListElement: allMovies.slice(0, 10).map((m, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: m.title,
      url: `${BASE}/movie/${movieSlug(m.title, m.id)}`,
    })),
  }

  return (
    <div className="flex flex-col min-h-screen bg-theme">
      <JsonLd data={jsonLd} />
      <SiteHeader activeYear={year} />

      <main className="flex-1 px-4 md:px-8 py-8 max-w-[1200px] mx-auto w-full">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-theme-3 mb-6">
          <Link href="/" className="hover:text-theme-1 transition-colors">CineRank</Link>
          <span>/</span>
          <Link href="/genre" className="hover:text-theme-1 transition-colors">Genres</Link>
          <span>/</span>
          <span className={`font-medium ${genre.accent}`}>{genre.name}</span>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-3xl">{genre.emoji}</span>
              <h1 className={`text-3xl font-bold tracking-tight ${genre.accent}`}>
                {genre.name}
              </h1>
            </div>
            <p className="text-theme-3 text-sm">
              {allMovies.length} movies · {year} · ranked by IMDb rating
            </p>
          </div>

          {/* Year selector */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] text-theme-3 uppercase tracking-wider mr-1">Year</span>
            {years.slice(0, 8).map((y) => (
              <Link
                key={y}
                href={yearHref(genreSlug, y)}
                className={`
                  h-7 px-2.5 rounded-lg text-xs font-medium transition-colors
                  ${y === year
                    ? 'bg-[var(--text-1)] text-[var(--bg)]'
                    : 'bg-surface border border-[var(--border)] text-theme-3 hover:text-theme-1'
                  }
                `}
              >
                {y}
              </Link>
            ))}
            {years.length > 8 && (
              <details className="relative">
                <summary className="h-7 px-2.5 rounded-lg text-xs font-medium cursor-pointer bg-surface border border-[var(--border)] text-theme-3 hover:text-theme-1 list-none flex items-center">
                  More
                </summary>
                <div className="absolute right-0 top-9 z-20 bg-[var(--surface)] border border-[var(--border)] rounded-xl p-2 flex flex-col gap-0.5 shadow-xl min-w-[80px]">
                  {years.slice(8).map((y) => (
                    <Link
                      key={y}
                      href={yearHref(genreSlug, y)}
                      className={`
                        h-7 px-3 rounded-lg text-xs font-medium transition-colors
                        ${y === year
                          ? 'bg-[var(--text-1)] text-[var(--bg)]'
                          : 'text-theme-3 hover:text-theme-1 hover:bg-surface-2'
                        }
                      `}
                    >
                      {y}
                    </Link>
                  ))}
                </div>
              </details>
            )}
          </div>
        </div>

        {/* Movie grid */}
        {allMovies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <span className="text-5xl mb-4">{genre.emoji}</span>
            <h2 className="text-lg font-medium text-theme-2 mb-2">
              No {genre.name} movies found for {year}
            </h2>
            <p className="text-theme-3 text-sm max-w-xs">
              Try a different year using the selector above.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
            {allMovies.map((movie, i) => (
              <MovieGridCard key={movie.id} movie={movie} rank={i + 1} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
