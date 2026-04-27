import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import YearPageContent from '@/components/YearPageContent'

const CURRENT_YEAR = 2026
const FIRST_YEAR = 2010

interface Props {
  params: { year: string }
}

export async function generateStaticParams() {
  // Exclude current year — it lives at /
  return Array.from({ length: CURRENT_YEAR - FIRST_YEAR }, (_, i) => ({
    year: String(FIRST_YEAR + i),
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const year = parseInt(params.year, 10)
  if (isNaN(year) || year < FIRST_YEAR || year >= CURRENT_YEAR) return {}

  const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? ''
  const title = `Best Movies of ${year} — Box Office, IMDb & Rotten Tomatoes Rankings`
  const description = `Ranked: the highest-grossing and best-rated movies of ${year}. Box Office worldwide revenue, IMDb scores, and Rotten Tomatoes ratings all in one place.`

  return {
    title,
    description,
    keywords: [`${year} movies`, 'box office', 'IMDb ratings', 'Rotten Tomatoes', 'best movies', String(year)],
    openGraph: {
      type: 'website',
      title: `${year} Top Movies — CineRank`,
      description,
      url: `${BASE}/${year}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${year} Top Movies — Box Office, IMDb & RT`,
      description,
    },
    alternates: { canonical: `${BASE}/${year}` },
  }
}

export default function YearPage({ params }: Props) {
  const year = parseInt(params.year, 10)

  if (isNaN(year) || year < FIRST_YEAR || year >= CURRENT_YEAR) {
    notFound()
  }

  return <YearPageContent year={year} />
}
