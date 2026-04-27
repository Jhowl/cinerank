import type { TMDBMovie, TMDBMovieDetail, TMDBMovieDetailFull } from '@/types/movie'
import { withCache, TTL } from './redis'

export { movieSlug, parseSlugId } from './slugs'

const TMDB_BASE = 'https://api.themoviedb.org/3'

function headers() {
  return {
    Authorization: `Bearer ${process.env.TMDB_API_TOKEN}`,
    'Content-Type': 'application/json',
  }
}

export function posterUrl(path: string | null, size = 'w500'): string | null {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null
}

export async function fetchMoviesByYear(year: number): Promise<TMDBMovie[]> {
  return withCache(`tmdb:list:${year}`, TTL.yearList, async () => {
    const params = new URLSearchParams({
      primary_release_year: String(year),
      sort_by: 'revenue.desc',
      include_adult: 'false',
      include_video: 'false',
      with_original_language: 'en',
      'vote_count.gte': '10',
      page: '1',
    })

    const res = await fetch(`${TMDB_BASE}/discover/movie?${params}`, {
      headers: headers(),
      next: { revalidate: TTL.yearList },
    })
    if (!res.ok) throw new Error(`TMDB discover failed: ${res.status}`)
    const data = await res.json()

    const params2 = new URLSearchParams({ ...Object.fromEntries(params), page: '2' })
    const res2 = await fetch(`${TMDB_BASE}/discover/movie?${params2}`, {
      headers: headers(),
      next: { revalidate: TTL.yearList },
    })
    const data2 = res2.ok ? await res2.json() : { results: [] }

    return [...(data.results ?? []), ...(data2.results ?? [])] as TMDBMovie[]
  })
}

export async function fetchMovieDetails(tmdbId: number): Promise<TMDBMovieDetail | null> {
  return withCache(`tmdb:detail:${tmdbId}`, TTL.movieDetail, async () => {
    const res = await fetch(
      `${TMDB_BASE}/movie/${tmdbId}?append_to_response=external_ids`,
      { headers: headers(), next: { revalidate: TTL.movieDetail } }
    )
    if (!res.ok) return null
    return res.json() as Promise<TMDBMovieDetail>
  })
}

export async function fetchMoviesByGenre(genreId: number, year: number): Promise<TMDBMovie[]> {
  return withCache(`tmdb:genre:${genreId}:${year}`, TTL.yearList, async () => {
    const params = new URLSearchParams({
      primary_release_year: String(year),
      sort_by: 'vote_average.desc',
      include_adult: 'false',
      include_video: 'false',
      with_original_language: 'en',
      'vote_count.gte': '20',
      with_genres: String(genreId),
      page: '1',
    })

    const res = await fetch(`${TMDB_BASE}/discover/movie?${params}`, {
      headers: headers(),
      next: { revalidate: TTL.yearList },
    })
    if (!res.ok) return []
    const data = await res.json()

    const params2 = new URLSearchParams({ ...Object.fromEntries(params), page: '2' })
    const res2 = await fetch(`${TMDB_BASE}/discover/movie?${params2}`, {
      headers: headers(),
      next: { revalidate: TTL.yearList },
    })
    const data2 = res2.ok ? await res2.json() : { results: [] }

    return [...(data.results ?? []), ...(data2.results ?? [])] as TMDBMovie[]
  })
}

export async function fetchMovieDetailsFull(tmdbId: number): Promise<TMDBMovieDetailFull | null> {
  return withCache(`tmdb:full:${tmdbId}`, TTL.movieDetail, async () => {
    const res = await fetch(
      `${TMDB_BASE}/movie/${tmdbId}?append_to_response=credits,external_ids`,
      { headers: headers(), next: { revalidate: TTL.movieDetail } }
    )
    if (!res.ok) return null
    return res.json() as Promise<TMDBMovieDetailFull>
  })
}
