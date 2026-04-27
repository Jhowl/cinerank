import type { Metadata } from 'next'
import YearPageContent from '@/components/YearPageContent'

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? ''

export const metadata: Metadata = {
  title: 'Best Movies of 2026 — Box Office, IMDb & Rotten Tomatoes Rankings',
  description: 'Ranked: the highest-grossing and best-rated movies of 2026. Worldwide box office revenue, IMDb scores, and Rotten Tomatoes ratings updated hourly.',
  keywords: ['2026 movies', 'best movies 2026', 'box office 2026', 'IMDb ratings', 'Rotten Tomatoes 2026', 'movie rankings'],
  openGraph: {
    type: 'website',
    title: '2026 Top Movies — CineRank',
    description: 'Box office, IMDb and Rotten Tomatoes rankings for the best movies of 2026, updated hourly.',
    url: BASE,
  },
  twitter: {
    card: 'summary_large_image',
    title: '2026 Top Movies — Box Office, IMDb & RT | CineRank',
    description: 'Worldwide box office, IMDb scores, and Rotten Tomatoes ratings for 2026 movies.',
  },
  alternates: { canonical: BASE || '/' },
}

export default function HomePage() {
  return <YearPageContent year={2026} />
}
