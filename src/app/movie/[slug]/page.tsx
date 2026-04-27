import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getMovieDetail } from '@/lib/movies'
import { parseSlugId, movieSlug } from '@/lib/tmdb'
import { genreSlugFromName } from '@/lib/genres'
import SiteHeader from '@/components/SiteHeader'
import Footer from '@/components/Footer'
import ShareButton from '@/components/ShareButton'
import JsonLd from '@/components/JsonLd'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = parseSlugId(params.slug)
  if (!id) return {}
  const movie = await getMovieDetail(id)
  if (!movie) return {}

  const scores = [
    movie.imdbRating ? `IMDb ${movie.imdbRating.toFixed(1)}/10` : '',
    movie.rottenTomatoesScore !== null ? `RT ${movie.rottenTomatoesScore}%` : '',
    movie.boxOffice !== 'N/A' ? `${movie.boxOffice} worldwide` : '',
  ].filter(Boolean).join(' · ')

  const baseDesc = movie.overview
    ? movie.overview.slice(0, 110) + (movie.overview.length > 110 ? '…' : '')
    : ''

  const desc = [baseDesc, scores].filter(Boolean).join(' — ')
  const ogTitle = `${movie.title} (${movie.year})${scores ? ` — ${scores}` : ''}`

  const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? ''
  const slug = movieSlug(movie.title, movie.id)

  return {
    title: `${movie.title} (${movie.year})`,
    description: desc || `${movie.title} (${movie.year}) ranked on CineRank`,
    keywords: [movie.title, String(movie.year), ...movie.genres, 'movie rating', 'box office'],
    openGraph: {
      type: 'video.movie',
      title: ogTitle,
      description: desc,
      url: `${BASE}/movie/${slug}`,
      images: movie.backdrop
        ? [{ url: movie.backdrop, width: 1280, height: 720, alt: movie.title }]
        : movie.posterUrl
        ? [{ url: movie.posterUrl, width: 500, height: 750, alt: movie.title }]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: desc,
      images: movie.backdrop ? [movie.backdrop] : movie.posterUrl ? [movie.posterUrl] : [],
    },
    alternates: { canonical: `${BASE}/movie/${slug}` },
  }
}

function RuntimeBadge({ minutes }: { minutes: number }) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return <span>{h}h {m}m</span>
}

function RatingPill({
  label,
  value,
  sub,
  color,
}: {
  label: string
  value: string | null
  sub?: string
  color: string
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-0.5 px-5 py-3 rounded-xl bg-surface border border-[var(--border)] min-w-[90px]">
      <span className="text-[10px] font-medium text-theme-3 uppercase tracking-wider">{label}</span>
      <span className={`text-xl font-bold font-mono ${color}`}>
        {value ?? <span className="text-theme-3 text-base">N/A</span>}
      </span>
      {sub && <span className="text-[10px] text-theme-3">{sub}</span>}
    </div>
  )
}

export default async function MoviePage({ params }: Props) {
  const id = parseSlugId(params.slug)
  if (!id) notFound()

  const movie = await getMovieDetail(id)
  if (!movie) notFound()

  const yearHref = movie.year === 2026 ? '/' : `/${movie.year}`
  const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? ''
  const slug = movieSlug(movie.title, movie.id)

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Movie',
    name: movie.title,
    datePublished: String(movie.year),
    description: movie.overview || undefined,
    image: movie.posterUrl ?? undefined,
    url: `${BASE}/movie/${slug}`,
    genre: movie.genres,
    ...(movie.runtime ? { duration: `PT${movie.runtime}M` } : {}),
    ...(movie.director ? { director: { '@type': 'Person', name: movie.director } } : {}),
    ...(movie.cast.length > 0
      ? { actor: movie.cast.slice(0, 5).map((c) => ({ '@type': 'Person', name: c.name })) }
      : {}),
    ...(movie.imdbRating
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: String(movie.imdbRating),
            bestRating: '10',
            worstRating: '1',
            ratingCount: movie.voteCount > 0 ? movie.voteCount : undefined,
          },
        }
      : {}),
  }

  return (
    <div className="flex flex-col min-h-screen bg-theme">
      <JsonLd data={jsonLd} />
      <SiteHeader activeYear={movie.year} />

      {/* Hero */}
      <div className="relative w-full h-[320px] md:h-[420px] overflow-hidden">
        {movie.backdrop ? (
          <Image
            src={movie.backdrop}
            alt={movie.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        ) : (
          <div className="w-full h-full bg-surface-2" />
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg)]/80 to-transparent" />
      </div>

      {/* Content — overlaps hero */}
      <main className="flex-1 px-4 md:px-8 pb-16 max-w-[1100px] mx-auto w-full -mt-32 md:-mt-44 relative z-10">
        <div className="flex flex-col sm:flex-row gap-6 md:gap-8 items-start">

          {/* Poster */}
          <div className="shrink-0 w-[130px] sm:w-[160px] md:w-[200px] rounded-xl overflow-hidden shadow-2xl border border-[var(--border)] bg-surface-2 aspect-[2/3] relative">
            {movie.posterUrl ? (
              <Image
                src={movie.posterUrl}
                alt={movie.title}
                fill
                priority
                className="object-cover"
                sizes="200px"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-theme-3">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor" opacity="0.3">
                  <path d="M4 8a4 4 0 014-4h16a4 4 0 014 4v16a4 4 0 01-4 4H8a4 4 0 01-4-4V8z"/>
                </svg>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0 pt-2">
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-xs text-theme-3 mb-3">
              <Link href="/" className="hover:text-theme-1 transition-colors">CineRank</Link>
              <span>/</span>
              <Link href={yearHref} className="hover:text-theme-1 transition-colors">{movie.year}</Link>
              <span>/</span>
              <span className="text-theme-2 truncate max-w-[200px]">{movie.title}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-theme-1 leading-tight text-balance">
              {movie.title}
            </h1>

            {movie.tagline && (
              <p className="text-theme-2 italic text-sm mt-1.5">{movie.tagline}</p>
            )}

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-2 mt-3 text-sm text-theme-2">
              <span>{movie.year}</span>
              {movie.runtime && (
                <>
                  <span className="text-theme-3">·</span>
                  <RuntimeBadge minutes={movie.runtime} />
                </>
              )}
              {movie.genres.slice(0, 3).map((g) => (
                <Link
                  key={g}
                  href={`/genre/${genreSlugFromName(g)}`}
                  className="px-2 py-0.5 rounded-full bg-surface border border-[var(--border)] text-xs text-theme-2 hover:border-[var(--border-2)] hover:text-theme-1 transition-colors"
                >
                  {g}
                </Link>
              ))}
              {movie.director && (
                <>
                  <span className="text-theme-3">·</span>
                  <span>dir. {movie.director}</span>
                </>
              )}
            </div>

            {/* Rating pills */}
            <div className="flex flex-wrap gap-2.5 mt-5">
              <RatingPill
                label="Box Office"
                value={movie.boxOffice !== 'N/A' ? movie.boxOffice : null}
                sub="worldwide"
                color="text-amber-500"
              />
              <RatingPill
                label="IMDb"
                value={movie.imdbRating ? `${movie.imdbRating.toFixed(1)}` : null}
                sub="out of 10"
                color="text-blue-400"
              />
              <RatingPill
                label="Rotten Tomatoes"
                value={movie.rottenTomatoesScore !== null ? `${movie.rottenTomatoesScore}%` : null}
                sub="tomatometer"
                color="text-red-400"
              />
              {movie.budget > 0 && (
                <RatingPill
                  label="Budget"
                  value={
                    movie.budget >= 1_000_000_000
                      ? `$${(movie.budget / 1_000_000_000).toFixed(1)}B`
                      : `$${Math.round(movie.budget / 1_000_000)}M`
                  }
                  sub="production"
                  color="text-theme-2"
                />
              )}
            </div>

            {/* Share */}
            <div className="mt-4 flex items-center gap-3">
              <ShareButton movie={movie} variant="full" />
              {movie.imdbId && (
                <a
                  href={`https://www.imdb.com/title/${movie.imdbId}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium bg-surface border border-[var(--border)] text-theme-2 hover:text-theme-1 transition-colors"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M2 2h2v8H2zM5 2h2l1.5 3.5L10 2h2v8h-2V5.5L8.5 9h-1L6 5.5V10H5z"/>
                  </svg>
                  IMDb page
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Overview */}
        {movie.overview && (
          <div className="mt-10">
            <h2 className="text-xs font-semibold text-theme-3 uppercase tracking-wider mb-3">Overview</h2>
            <p className="text-theme-2 text-sm leading-relaxed max-w-[720px]">{movie.overview}</p>
          </div>
        )}

        {/* Cast */}
        {movie.cast.length > 0 && (
          <div className="mt-10">
            <h2 className="text-xs font-semibold text-theme-3 uppercase tracking-wider mb-4">Cast</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {movie.cast.map((member) => (
                <div key={member.name + member.character} className="flex flex-col items-center text-center gap-2">
                  <div className="w-14 h-14 rounded-full overflow-hidden bg-surface-2 border border-[var(--border)] relative shrink-0">
                    {member.photoUrl ? (
                      <Image
                        src={member.photoUrl}
                        alt={member.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-theme-3 text-lg font-semibold">
                        {member.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-theme-1 leading-tight">{member.name}</p>
                    <p className="text-[10px] text-theme-3 leading-tight mt-0.5 line-clamp-1">{member.character}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Back link */}
        <div className="mt-12">
          <Link
            href={yearHref}
            className="inline-flex items-center gap-1.5 text-xs text-theme-3 hover:text-theme-1 transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M7.5 2L3.5 6l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to {movie.year} rankings
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}
