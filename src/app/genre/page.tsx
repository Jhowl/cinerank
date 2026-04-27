import type { Metadata } from 'next'
import Link from 'next/link'
import { GENRES } from '@/lib/genres'
import SiteHeader from '@/components/SiteHeader'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Browse by Genre',
  description: 'Explore top movies by genre — Action, Animation, Comedy, Horror, Sci-Fi and more. Ranked by IMDb and Rotten Tomatoes.',
}

export default function GenresPage() {
  return (
    <div className="flex flex-col min-h-screen bg-theme">
      <SiteHeader />

      <main className="flex-1 px-4 md:px-8 py-10 max-w-[1100px] mx-auto w-full">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs text-theme-3 mb-3">
            <Link href="/" className="hover:text-theme-1 transition-colors">CineRank</Link>
            <span>/</span>
            <span className="text-theme-2">Genres</span>
          </div>
          <h1 className="text-3xl font-bold text-theme-1 tracking-tight">Browse by Genre</h1>
          <p className="text-theme-3 text-sm mt-1.5">
            Top-rated movies for each genre, updated hourly.
          </p>
        </div>

        {/* Genre grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {GENRES.map((genre) => (
            <Link
              key={genre.id}
              href={`/genre/${genre.slug}`}
              className={`
                group flex flex-col items-start gap-3 p-4 rounded-xl border transition-all duration-150
                bg-surface hover:bg-surface-2 border-[var(--border)] hover:border-[var(--border-2)]
                hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20
              `}
            >
              <span className="text-2xl leading-none">{genre.emoji}</span>
              <div>
                <p className={`text-sm font-semibold ${genre.accent} leading-tight`}>
                  {genre.name}
                </p>
                <p className="text-[11px] text-theme-3 mt-0.5 group-hover:text-theme-2 transition-colors">
                  View rankings →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
