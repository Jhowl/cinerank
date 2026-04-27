import type { Movie, MetricType } from '@/types/movie'
import MovieCard from './MovieCard'

interface Props {
  title: string
  badge: string
  accentClass: string
  badgeClass: string
  movies: Movie[]
  metric: MetricType
}

const METRIC_ICONS: Record<MetricType, React.ReactNode> = {
  revenue: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
      <path d="M7 1v12M4 4.5c0-1.1.9-2 2-2h2a2 2 0 110 4H6a2 2 0 100 4h2a2 2 0 002-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  imdb: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
      <polygon points="7,1.5 8.8,5.2 13,5.7 10,8.6 10.7,12.7 7,10.7 3.3,12.7 4,8.6 1,5.7 5.2,5.2" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  rt: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
      <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M5 9s.5-4 4-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
}

export default function MovieList({ title, badge, accentClass, badgeClass, movies, metric }: Props) {
  return (
    <section>
      <div className="flex items-center gap-2.5 mb-4">
        <span className={accentClass}>{METRIC_ICONS[metric]}</span>
        <h2 className="font-semibold text-theme-1 text-[15px]">{title}</h2>
        <span className={`ml-auto text-[11px] font-medium px-2 py-0.5 rounded-full border ${badgeClass}`}>
          {badge}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        {movies.length === 0 ? (
          <div className="py-8 text-center text-theme-3 text-sm">
            No data available for this metric
          </div>
        ) : (
          movies.map((movie, index) => (
            <MovieCard
              key={movie.id}
              rank={index + 1}
              movie={movie}
              metric={metric}
              accentClass={accentClass}
            />
          ))
        )}
      </div>
    </section>
  )
}
