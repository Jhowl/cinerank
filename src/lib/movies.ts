import type { Movie, TMDBMovie, MovieDetail } from '@/types/movie'
import { fetchMoviesByYear, fetchMoviesByGenre, fetchMovieDetails, fetchMovieDetailsFull, posterUrl, movieSlug } from './tmdb'
import { fetchOMDBData, parseIMDBRating, parseRTScore, parseBoxOffice } from './omdb'
import { withCache, TTL } from './redis'
import { getGenreBySlug } from './genres'

export function formatRevenue(revenue: number): string {
  if (revenue <= 0) return 'N/A'
  if (revenue >= 1_000_000_000) return `$${(revenue / 1_000_000_000).toFixed(1)}B`
  if (revenue >= 1_000_000) return `$${Math.round(revenue / 1_000_000)}M`
  return `$${(revenue / 1000).toFixed(0)}K`
}

async function enrichMovies(rawMovies: TMDBMovie[], year: number): Promise<Movie[]> {
  const BATCH = 8
  const results: Movie[] = []

  for (let i = 0; i < rawMovies.length; i += BATCH) {
    const batch = rawMovies.slice(i, i + BATCH)
    const settled = await Promise.allSettled(
      batch.map(async (m) => {
        const detail = await fetchMovieDetails(m.id)
        if (!detail) return null

        const imdbId = detail.external_ids?.imdb_id ?? detail.imdb_id ?? null
        const omdb = imdbId ? await fetchOMDBData(imdbId) : null

        const revenue = detail.revenue ?? 0
        const boxOffice = revenue > 0 ? formatRevenue(revenue) : (parseBoxOffice(omdb?.BoxOffice) ?? 'N/A')

        return {
          id: detail.id,
          imdbId,
          title: detail.title,
          year: new Date(detail.release_date).getFullYear() || year,
          posterUrl: posterUrl(detail.poster_path),
          genres: detail.genres?.map((g) => g.name) ?? [],
          runtime: detail.runtime ?? null,
          revenue,
          boxOffice,
          imdbRating: parseIMDBRating(omdb?.imdbRating),
          rottenTomatoesScore: parseRTScore(omdb?.Ratings),
        } satisfies Movie
      })
    )

    for (const r of settled) {
      if (r.status === 'fulfilled' && r.value) results.push(r.value)
    }
  }

  return results
}

export async function getMoviesForYear(year: number): Promise<Movie[]> {
  return withCache(`movies:year:${year}`, TTL.yearList, async () => {
    const rawMovies = await fetchMoviesByYear(year)
    if (!rawMovies.length) return []
    return enrichMovies(rawMovies, year)
  })
}

export async function getMoviesByGenre(genreSlug: string, year: number): Promise<Movie[]> {
  const genre = getGenreBySlug(genreSlug)
  if (!genre) return []

  return withCache(`movies:genre:${genre.id}:${year}`, TTL.yearList, async () => {
    const rawMovies = await fetchMoviesByGenre(genre.id, year)
    if (!rawMovies.length) return []
    return enrichMovies(rawMovies, year)
  })
}

export async function getMovieDetail(tmdbId: number): Promise<MovieDetail | null> {
  return withCache(`movie:detail:full:${tmdbId}`, TTL.movieDetail, async () => {
    const detail = await fetchMovieDetailsFull(tmdbId)
    if (!detail) return null

    const imdbId = detail.external_ids?.imdb_id ?? detail.imdb_id ?? null
    const omdb = imdbId ? await fetchOMDBData(imdbId) : null

    const revenue = detail.revenue ?? 0
    const boxOffice = revenue > 0 ? formatRevenue(revenue) : (parseBoxOffice(omdb?.BoxOffice) ?? 'N/A')

    const director = detail.credits?.crew?.find((c) => c.job === 'Director')?.name ?? null
    const cast = (detail.credits?.cast ?? []).slice(0, 12).map((c) => ({
      name: c.name,
      character: c.character,
      photoUrl: posterUrl(c.profile_path, 'w185'),
    }))

    return {
      id: detail.id,
      imdbId,
      title: detail.title,
      year: new Date(detail.release_date).getFullYear(),
      posterUrl: posterUrl(detail.poster_path, 'w500'),
      backdrop: posterUrl(detail.backdrop_path, 'w1280'),
      genres: detail.genres?.map((g) => g.name) ?? [],
      runtime: detail.runtime ?? null,
      revenue,
      boxOffice,
      imdbRating: parseIMDBRating(omdb?.imdbRating),
      rottenTomatoesScore: parseRTScore(omdb?.Ratings),
      tagline: detail.tagline ?? '',
      overview: detail.overview ?? '',
      budget: detail.budget ?? 0,
      voteAverage: detail.vote_average ?? 0,
      voteCount: detail.vote_count ?? 0,
      director,
      cast,
      slug: movieSlug(detail.title, detail.id),
    } satisfies MovieDetail
  })
}

export function buildLists(movies: Movie[], limit = 25) {
  const boxOfficeList = [...movies]
    .filter((m) => m.revenue > 0)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit)

  const imdbList = [...movies]
    .filter((m) => m.imdbRating !== null && m.imdbRating > 0)
    .sort((a, b) => (b.imdbRating ?? 0) - (a.imdbRating ?? 0))
    .slice(0, limit)

  const rtList = [...movies]
    .filter((m) => m.rottenTomatoesScore !== null && m.rottenTomatoesScore > 0)
    .sort((a, b) => (b.rottenTomatoesScore ?? 0) - (a.rottenTomatoesScore ?? 0))
    .slice(0, limit)

  return { boxOfficeList, imdbList, rtList }
}
