export interface Genre {
  id: number
  name: string
  slug: string
  emoji: string
  accent: string      // Tailwind text color
  bg: string          // Tailwind bg color (subtle)
  border: string      // Tailwind border color
}

export const GENRES: Genre[] = [
  { id: 28,    name: 'Action',           slug: 'action',           emoji: '💥', accent: 'text-orange-400',  bg: 'bg-orange-400/8',  border: 'border-orange-400/20' },
  { id: 12,    name: 'Adventure',        slug: 'adventure',        emoji: '🗺️', accent: 'text-teal-400',    bg: 'bg-teal-400/8',    border: 'border-teal-400/20'  },
  { id: 16,    name: 'Animation',        slug: 'animation',        emoji: '🎨', accent: 'text-purple-400',  bg: 'bg-purple-400/8',  border: 'border-purple-400/20'},
  { id: 35,    name: 'Comedy',           slug: 'comedy',           emoji: '😂', accent: 'text-yellow-400',  bg: 'bg-yellow-400/8',  border: 'border-yellow-400/20'},
  { id: 80,    name: 'Crime',            slug: 'crime',            emoji: '🔫', accent: 'text-slate-400',   bg: 'bg-slate-400/8',   border: 'border-slate-400/20' },
  { id: 99,    name: 'Documentary',      slug: 'documentary',      emoji: '🎥', accent: 'text-green-400',   bg: 'bg-green-400/8',   border: 'border-green-400/20' },
  { id: 18,    name: 'Drama',            slug: 'drama',            emoji: '🎭', accent: 'text-blue-400',    bg: 'bg-blue-400/8',    border: 'border-blue-400/20'  },
  { id: 10751, name: 'Family',           slug: 'family',           emoji: '👨‍👩‍👧', accent: 'text-pink-400',    bg: 'bg-pink-400/8',    border: 'border-pink-400/20'  },
  { id: 14,    name: 'Fantasy',          slug: 'fantasy',          emoji: '🧙', accent: 'text-violet-400',  bg: 'bg-violet-400/8',  border: 'border-violet-400/20'},
  { id: 36,    name: 'History',          slug: 'history',          emoji: '📜', accent: 'text-stone-400',   bg: 'bg-stone-400/8',   border: 'border-stone-400/20' },
  { id: 27,    name: 'Horror',           slug: 'horror',           emoji: '👻', accent: 'text-red-400',     bg: 'bg-red-400/8',     border: 'border-red-400/20'   },
  { id: 10402, name: 'Music',            slug: 'music',            emoji: '🎵', accent: 'text-indigo-400',  bg: 'bg-indigo-400/8',  border: 'border-indigo-400/20'},
  { id: 9648,  name: 'Mystery',          slug: 'mystery',          emoji: '🔍', accent: 'text-zinc-300',    bg: 'bg-zinc-400/8',    border: 'border-zinc-400/20'  },
  { id: 10749, name: 'Romance',          slug: 'romance',          emoji: '❤️', accent: 'text-rose-400',    bg: 'bg-rose-400/8',    border: 'border-rose-400/20'  },
  { id: 878,   name: 'Science Fiction',  slug: 'science-fiction',  emoji: '🚀', accent: 'text-cyan-400',    bg: 'bg-cyan-400/8',    border: 'border-cyan-400/20'  },
  { id: 53,    name: 'Thriller',         slug: 'thriller',         emoji: '😰', accent: 'text-amber-300',   bg: 'bg-amber-300/8',   border: 'border-amber-300/20' },
  { id: 10752, name: 'War',              slug: 'war',              emoji: '⚔️', accent: 'text-neutral-400', bg: 'bg-neutral-400/8', border: 'border-neutral-400/20'},
  { id: 37,    name: 'Western',          slug: 'western',          emoji: '🤠', accent: 'text-amber-500',   bg: 'bg-amber-500/8',   border: 'border-amber-500/20' },
]

export function getGenreBySlug(slug: string): Genre | null {
  return GENRES.find((g) => g.slug === slug) ?? null
}

export function getGenreByName(name: string): Genre | null {
  return GENRES.find((g) => g.name.toLowerCase() === name.toLowerCase()) ?? null
}

export function genreSlugFromName(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '-')
}
