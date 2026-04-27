export function movieSlug(title: string, id: number): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
  return `${base}-${id}`
}

export function parseSlugId(slug: string): number | null {
  const parts = slug.split('-')
  const id = parseInt(parts[parts.length - 1], 10)
  return isNaN(id) ? null : id
}
