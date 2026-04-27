'use client'

import { useState, useRef, useEffect } from 'react'
import type { Movie } from '@/types/movie'
import { movieSlug } from '@/lib/slugs'

interface Props {
  movie: Movie
  variant?: 'icon' | 'full'
}

function buildShareUrl(movie: Movie): string {
  const base = typeof window !== 'undefined' ? window.location.origin : (process.env.NEXT_PUBLIC_SITE_URL ?? '')
  const slug = movieSlug(movie.title, movie.id)
  return `${base}/movie/${slug}`
}

function buildShareText(movie: Movie): string {
  const scores = [
    movie.imdbRating ? `⭐ IMDb ${movie.imdbRating.toFixed(1)}/10` : '',
    movie.rottenTomatoesScore !== null ? `🍅 RT ${movie.rottenTomatoesScore}%` : '',
    movie.boxOffice !== 'N/A' ? `💰 ${movie.boxOffice}` : '',
  ].filter(Boolean).join(' · ')

  return `🎬 ${movie.title} (${movie.year})${scores ? `\n${scores}` : ''}`
}

const NETWORKS = [
  {
    id: 'twitter',
    label: 'X',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    color: 'hover:bg-zinc-800 hover:text-zinc-100',
    getUrl: (text: string, url: string) =>
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    color: 'hover:bg-green-600/20 hover:text-green-400',
    getUrl: (text: string, url: string) =>
      `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
    color: 'hover:bg-blue-500/20 hover:text-blue-400',
    getUrl: (text: string, url: string) =>
      `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
    color: 'hover:bg-blue-700/20 hover:text-blue-500',
    getUrl: (_text: string, url: string) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    id: 'reddit',
    label: 'Reddit',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
      </svg>
    ),
    color: 'hover:bg-orange-500/20 hover:text-orange-400',
    getUrl: (text: string, url: string) =>
      `https://reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`,
  },
]

function ScorePill({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex flex-col items-center px-3 py-1.5 rounded-lg bg-[var(--bg)] border border-[var(--border)]">
      <span className={`text-sm font-bold font-mono ${color}`}>{value}</span>
      <span className="text-[9px] text-theme-3 uppercase tracking-wider mt-0.5">{label}</span>
    </div>
  )
}

function NetworkButton({
  network,
  movie,
}: {
  network: (typeof NETWORKS)[number]
  movie: Movie
}) {
  function handleClick() {
    const url = buildShareUrl(movie)
    const text = buildShareText(movie)
    window.open(network.getUrl(text, url), '_blank', 'noopener,noreferrer,width=600,height=500')
  }

  return (
    <button
      onClick={handleClick}
      title={`Share on ${network.label}`}
      className={`w-9 h-9 rounded-lg flex items-center justify-center text-theme-3 border border-[var(--border)] transition-all duration-150 ${network.color}`}
    >
      {network.icon}
    </button>
  )
}

// ── Icon variant (card hover) ──────────────────────────────────────────────
function IconVariant({ movie }: { movie: Movie }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  async function handleCopy() {
    const url = buildShareUrl(movie)
    const text = buildShareText(movie)
    await navigator.clipboard.writeText(`${text}\n${url}`).catch(() => {})
    setCopied(true)
    setTimeout(() => { setCopied(false); setOpen(false) }, 1500)
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        title={`Share ${movie.title}`}
        aria-label={`Share ${movie.title}`}
        className="w-6 h-6 rounded-md flex items-center justify-center text-theme-3 hover:text-theme-1 hover:bg-surface-2 transition-all duration-150 opacity-0 group-hover:opacity-100 focus:opacity-100"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <circle cx="9.5" cy="2.5" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
          <circle cx="9.5" cy="9.5" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
          <circle cx="2.5" cy="6"   r="1.5" stroke="currentColor" strokeWidth="1.2"/>
          <path d="M4 5.2L8 3.3M4 6.8L8 8.7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 bottom-8 z-50 bg-[var(--surface)] border border-[var(--border)] rounded-xl shadow-xl p-2 flex items-center gap-1.5 min-w-max">
          {NETWORKS.slice(0, 3).map((n) => (
            <NetworkButton key={n.id} network={n} movie={movie} />
          ))}
          <button
            onClick={handleCopy}
            title="Copy link"
            className={`w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--border)] transition-all duration-150 ${copied ? 'text-green-400 border-green-400/30' : 'text-theme-3 hover:text-theme-1 hover:bg-surface-2'}`}
          >
            {copied ? (
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M2 7l3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <rect x="4.5" y="1.5" width="7" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M1.5 4.5h.5A1.5 1.5 0 013.5 6v5A1.5 1.5 0 015 12.5h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            )}
          </button>
        </div>
      )}
    </div>
  )
}

// ── Full variant (movie detail page) ──────────────────────────────────────
function FullVariant({ movie }: { movie: Movie }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    const url = buildShareUrl(movie)
    const text = buildShareText(movie)
    await navigator.clipboard.writeText(`${text}\n${url}`).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const hasScores = movie.imdbRating || movie.rottenTomatoesScore !== null || movie.boxOffice !== 'N/A'

  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl bg-surface border border-[var(--border)] w-full max-w-sm">
      <p className="text-xs font-semibold text-theme-3 uppercase tracking-wider">Share</p>

      {/* Scores row */}
      {hasScores && (
        <div className="flex gap-2 flex-wrap">
          {movie.imdbRating && (
            <ScorePill label="IMDb" value={`${movie.imdbRating.toFixed(1)}/10`} color="text-blue-400" />
          )}
          {movie.rottenTomatoesScore !== null && (
            <ScorePill label="Rotten Tomatoes" value={`${movie.rottenTomatoesScore}%`} color="text-red-400" />
          )}
          {movie.boxOffice !== 'N/A' && (
            <ScorePill label="Box Office" value={movie.boxOffice} color="text-amber-500" />
          )}
        </div>
      )}

      {/* Network buttons */}
      <div className="flex items-center gap-2 flex-wrap">
        {NETWORKS.map((n) => (
          <NetworkButton key={n.id} network={n} movie={movie} />
        ))}

        {/* Copy */}
        <button
          onClick={handleCopy}
          title="Copy link"
          className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-all duration-150 ${
            copied
              ? 'text-green-400 border-green-400/30 bg-green-400/5'
              : 'text-theme-3 border-[var(--border)] hover:text-theme-1 hover:bg-surface-2'
          }`}
        >
          {copied ? (
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 7l3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <rect x="4.5" y="1.5" width="7" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M1.5 4.5h.5A1.5 1.5 0 013.5 6v5A1.5 1.5 0 015 12.5h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}

export default function ShareButton({ movie, variant = 'icon' }: Props) {
  if (variant === 'full') return <FullVariant movie={movie} />
  return <IconVariant movie={movie} />
}
