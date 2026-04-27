import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getGenreBySlug, GENRES } from '@/lib/genres'
import GenrePageContent from '@/components/GenrePageContent'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return GENRES.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const genre = getGenreBySlug(params.slug)
  if (!genre) return {}
  return {
    title: `Best ${genre.name} Movies 2026`,
    description: `Top-rated ${genre.name} movies of 2026 ranked by IMDb and Rotten Tomatoes scores.`,
    openGraph: {
      title: `Best ${genre.name} Movies 2026 | CineRank`,
      description: `Top-rated ${genre.name} movies of 2026.`,
    },
    alternates: { canonical: `/genre/${genre.slug}` },
  }
}

export default function GenrePage({ params }: Props) {
  const genre = getGenreBySlug(params.slug)
  if (!genre) notFound()
  return <GenrePageContent genreSlug={params.slug} year={2026} />
}
