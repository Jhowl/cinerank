import type { Movie } from '@/types/movie'
import Image from 'next/image'
import Link from 'next/link'
import { movieSlug } from '@/lib/slugs'

interface Props {
  movie: Movie
  rank?: number
}

export default function MovieGridCard({ movie, rank }: Props) {
  const slug = movieSlug(movie.title, movie.id)

  return (
    <Link
      href={`/movie/${slug}`}
      className="group flex flex-col rounded-xl overflow-hidden bg-surface border border-[var(--border)] hover:border-[var(--border-2)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/30"
    >
      {/* Poster */}
      <div className="relative aspect-[2/3] w-full bg-surface-2 overflow-hidden">
        {movie.posterUrl ? (
          <Image
            src={movie.posterUrl}
            alt={movie.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-theme-3">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor" opacity="0.2">
              <path d="M4 8a4 4 0 014-4h16a4 4 0 014 4v16a4 4 0 01-4 4H8a4 4 0 01-4-4V8z"/>
            </svg>
          </div>
        )}

        {/* Rank badge */}
        {rank !== undefined && (
          <div className="absolute top-2 left-2 w-6 h-6 rounded-md bg-black/70 backdrop-blur-sm flex items-center justify-center">
            <span className="text-[10px] font-bold text-white font-mono">{rank}</span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-3">
          <div className="flex flex-wrap gap-1">
            {movie.imdbRating && (
              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-blue-500/80 text-white">
                ★ {movie.imdbRating.toFixed(1)}
              </span>
            )}
            {movie.rottenTomatoesScore !== null && (
              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-red-500/80 text-white">
                🍅 {movie.rottenTomatoesScore}%
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-xs font-medium text-theme-1 line-clamp-2 leading-snug group-hover:text-white transition-colors">
          {movie.title}
        </p>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-[10px] text-theme-3">{movie.year}</span>
          {movie.boxOffice !== 'N/A' && (
            <span className="text-[10px] font-mono text-amber-500">{movie.boxOffice}</span>
          )}
        </div>
      </div>
    </Link>
  )
}
