import type { Metadata } from 'next'
import ThemeProvider from '@/components/ThemeProvider'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export const metadata: Metadata = {
  title: {
    default: 'CineRank — Movie Rankings by Box Office, IMDb & Rotten Tomatoes',
    template: '%s | CineRank',
  },
  description: 'Discover the top movies of every year ranked by worldwide Box Office revenue, IMDb rating, and Rotten Tomatoes score. Updated hourly.',
  keywords: ['movie rankings', 'box office', 'IMDb ratings', 'Rotten Tomatoes', 'best movies', 'film rankings'],
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: 'website',
    siteName: 'CineRank',
    title: 'CineRank — Movie Rankings',
    description: 'Top movies ranked by worldwide Box Office, IMDb, and Rotten Tomatoes. Updated hourly.',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@cinerank',
    title: 'CineRank — Movie Rankings',
    description: 'Top movies ranked by Box Office, IMDb, and Rotten Tomatoes.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Anti-flash: apply stored theme before paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme')||'dark';document.documentElement.classList.add(t)})()`,
          }}
        />
      </head>
      <body className="min-h-screen bg-theme text-theme-1 antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
