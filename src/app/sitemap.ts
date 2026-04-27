import type { MetadataRoute } from 'next'
import { GENRES } from '@/lib/genres'

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
const CURRENT_YEAR = 2026
const FIRST_YEAR = 2010
const YEARS = Array.from({ length: CURRENT_YEAR - FIRST_YEAR + 1 }, (_, i) => CURRENT_YEAR - i)

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const yearPages: MetadataRoute.Sitemap = YEARS.map((year) => ({
    url: year === CURRENT_YEAR ? BASE : `${BASE}/${year}`,
    lastModified: now,
    changeFrequency: year === CURRENT_YEAR ? 'hourly' : 'weekly',
    priority: year === CURRENT_YEAR ? 1.0 : 0.8,
  }))

  const genreIndex: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/genre`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]

  const genreCurrentYear: MetadataRoute.Sitemap = GENRES.map((g) => ({
    url: `${BASE}/genre/${g.slug}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.7,
  }))

  const genrePastYears: MetadataRoute.Sitemap = GENRES.flatMap((g) =>
    YEARS.slice(1).map((year) => ({
      url: `${BASE}/genre/${g.slug}/${year}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    }))
  )

  const compareRoute: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/compare`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
  ]

  return [...yearPages, ...genreIndex, ...genreCurrentYear, ...genrePastYears, ...compareRoute]
}
