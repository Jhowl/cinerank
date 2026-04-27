import type { OMDBData } from '@/types/movie'
import { withCache, TTL } from './redis'

const OMDB_BASE = 'https://www.omdbapi.com'

export async function fetchOMDBData(imdbId: string): Promise<OMDBData | null> {
  return withCache(`omdb:${imdbId}`, TTL.omdb, async () => {
    const res = await fetch(
      `${OMDB_BASE}/?i=${imdbId}&apikey=${process.env.OMDB_API_KEY}`,
      { next: { revalidate: TTL.omdb } }
    )
    if (!res.ok) return null
    const data: OMDBData = await res.json()
    if (data.Response === 'False') return null
    return data
  })
}

export function parseIMDBRating(value: string | undefined): number | null {
  if (!value || value === 'N/A') return null
  const n = parseFloat(value)
  return isNaN(n) ? null : n
}

export function parseRTScore(ratings: OMDBData['Ratings'] | undefined): number | null {
  if (!ratings) return null
  const rt = ratings.find((r) => r.Source === 'Rotten Tomatoes')
  if (!rt) return null
  const score = parseInt(rt.Value.replace('%', ''), 10)
  return isNaN(score) ? null : score
}

export function parseBoxOffice(value: string | undefined): string | null {
  if (!value || value === 'N/A') return null
  return value
}
