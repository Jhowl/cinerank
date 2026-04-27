export interface Movie {
  id: number
  imdbId: string | null
  title: string
  year: number
  posterUrl: string | null
  genres: string[]
  runtime: number | null
  revenue: number
  boxOffice: string
  imdbRating: number | null
  rottenTomatoesScore: number | null
}

export type MetricType = 'revenue' | 'imdb' | 'rt'

export interface TMDBMovie {
  id: number
  title: string
  poster_path: string | null
  release_date: string
  genre_ids: number[]
  revenue?: number
}

export interface TMDBMovieDetail {
  id: number
  title: string
  poster_path: string | null
  release_date: string
  revenue: number
  runtime: number | null
  genres: { id: number; name: string }[]
  external_ids?: { imdb_id: string | null }
  imdb_id?: string | null
}

export interface OMDBData {
  imdbRating: string
  Ratings: { Source: string; Value: string }[]
  BoxOffice: string
  Response: string
}

export interface CastMember {
  id: number
  name: string
  character: string
  profile_path: string | null
  order: number
}

export interface CrewMember {
  id: number
  name: string
  job: string
  department: string
  profile_path: string | null
}

export interface TMDBMovieDetailFull extends TMDBMovieDetail {
  backdrop_path: string | null
  tagline: string
  overview: string
  budget: number
  vote_average: number
  vote_count: number
  status: string
  production_companies: { id: number; name: string; logo_path: string | null }[]
  credits: {
    cast: CastMember[]
    crew: CrewMember[]
  }
}

export interface MovieDetail extends Movie {
  backdrop: string | null
  tagline: string
  overview: string
  budget: number
  voteAverage: number
  voteCount: number
  director: string | null
  cast: { name: string; character: string; photoUrl: string | null }[]
  slug: string
}
