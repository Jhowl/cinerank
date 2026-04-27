import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getGenreBySlug, GENRES } from '@/lib/genres'
import GenrePageContent from '@/components/GenrePageContent'

const CURRENT_YEAR = 2026
const FIRST_YEAR = 2010

interface Props {
  params: { slug: string; year: string }
}

export async function generateStaticParams() {
  const years = Array.from({ length: CURRENT_YEAR - FIRST_YEAR }, (_, i) => FIRST_YEAR + i)
  return GENRES.flatMap((g) => years.map((y) => ({ slug: g.slug, year: String(y) })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const genre = getGenreBySlug(params.slug)
  const year = parseInt(params.year, 10)
  if (!genre || isNaN(year)) return {}
  return {
    title: `Best ${genre.name} Movies ${year}`,
    description: `Top-rated ${genre.name} movies of ${year} ranked by IMDb and Rotten Tomatoes scores.`,
    openGraph: {
      title: `Best ${genre.name} Movies ${year} | CineRank`,
      description: `Top-rated ${genre.name} movies of ${year}.`,
    },
    alternates: { canonical: `/genre/${genre.slug}/${year}` },
  }
}

export default function GenreYearPage({ params }: Props) {
  const genre = getGenreBySlug(params.slug)
  const year = parseInt(params.year, 10)

  if (!genre || isNaN(year) || year < FIRST_YEAR || year > CURRENT_YEAR) notFound()

  return <GenrePageContent genreSlug={params.slug} year={year} />
}
