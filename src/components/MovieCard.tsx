import type { Movie, MetricType } from '@/types/movie'
import Image from 'next/image'
import Link from 'next/link'
import ShareButton from './ShareButton'
import { movieSlug } from '@/lib/slugs'
import { genreSlugFromName } from '@/lib/genres'

interface Props {
  rank: number
  movie: Movie
  metric: MetricType
  accentClass: string
}

function MetricValue({ movie, metric, accentClass }: { movie: Movie; metric: MetricType; accentClass: string }) {
  if (metric === 'revenue') {
    return (
      <span className={`text-sm font-semibold font-mono ${accentClass}`}>
        {movie.boxOffice}
      </span>
    )
  }
  if (metric === 'imdb') {
    return movie.imdbRating ? (
      <span className={`text-sm font-semibold font-mono ${accentClass}`}>
        {movie.imdbRating.toFixed(1)}
        <span className="text-theme-3 font-normal text-xs">/10</span>
      </span>
    ) : (
      <span className="text-xs text-theme-3">N/A</span>
    )
  }
  if (metric === 'rt') {
    return movie.rottenTomatoesScore !== null ? (
      <span className={`text-sm font-semibold font-mono ${accentClass}`}>
        {movie.rottenTomatoesScore}
        <span className="text-theme-3 font-normal text-xs">%</span>
      </span>
    ) : (
      <span className="text-xs text-theme-3">N/A</span>
    )
  }
  return null
}

function SecondaryBadges({ movie, metric }: { movie: Movie; metric: MetricType }) {
  const items: React.ReactNode[] = []

  if (metric !== 'imdb' && movie.imdbRating) {
    items.push(
      <span key="imdb" className="text-[10px] text-theme-3 font-mono">
        ★ {movie.imdbRating.toFixed(1)}
      </span>
    )
  }
  if (metric !== 'rt' && movie.rottenTomatoesScore !== null) {
    items.push(
      <span key="rt" className="text-[10px] text-theme-3 font-mono">
        🍅 {movie.rottenTomatoesScore}%
      </span>
    )
  }
  if (metric !== 'revenue' && movie.revenue > 0) {
    items.push(
      <span key="rev" className="text-[10px] text-theme-3 font-mono">
        {movie.boxOffice}
      </span>
    )
  }

  if (!items.length) return null
  return (
    <div className="flex items-center gap-2 mt-1 flex-wrap">
      {items}
    </div>
  )
}

export default function MovieCard({ rank, movie, metric, accentClass }: Props) {
  const isTop3 = rank <= 3
  const slug = movieSlug(movie.title, movie.id)

  return (
    <article className="group flex items-start gap-3 p-3 rounded-xl bg-surface border border-transparent hover:border-[var(--border)] hover:bg-surface-2 transition-all duration-150">
      {/* Rank */}
      <div
        className={`
          flex items-center justify-center shrink-0 w-7 h-7 mt-1 rounded-lg text-sm font-semibold font-mono transition-colors
          ${isTop3 ? 'bg-surface-2 text-theme-2' : 'text-theme-3 group-hover:text-theme-2'}
        `}
      >
        {rank}
      </div>

      {/* Poster — larger */}
      <Link href={`/movie/${slug}`} className="shrink-0 w-[58px] h-[87px] rounded-lg overflow-hidden bg-surface-2 relative shadow-sm hover:opacity-90 transition-opacity">
        {movie.posterUrl ? (
          <Image
            src={movie.posterUrl}
            alt={movie.title}
            fill
            className="object-cover"
            sizes="58px"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-theme-3">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" opacity="0.4">
              <path d="M3 5a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V5z"/>
            </svg>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0 py-0.5">
        <div className="flex items-start justify-between gap-1">
          <Link
            href={`/movie/${slug}`}
            className="text-sm font-medium text-theme-1 leading-snug line-clamp-2 hover:underline underline-offset-2 decoration-[var(--border-2)]"
          >
            {movie.title}
          </Link>
          <ShareButton movie={movie} />
        </div>

        {movie.genres.length > 0 && (
          <div className="flex gap-1 mt-1.5 flex-wrap">
            {movie.genres.slice(0, 2).map((g) => (
              <Link
                key={g}
                href={`/genre/${genreSlugFromName(g)}`}
                className="text-[10px] text-theme-3 bg-surface-2 px-1.5 py-0.5 rounded hover:text-theme-1 hover:bg-[var(--border)] transition-colors"
              >
                {g}
              </Link>
            ))}
          </div>
        )}

        <div className="mt-2">
          <MetricValue movie={movie} metric={metric} accentClass={accentClass} />
        </div>

        <SecondaryBadges movie={movie} metric={metric} />
      </div>
    </article>
  )
}
