/** Normalise text for search: upper-case, no spaces, hyphens, slashes or dots. "pc200-8" → "PC2008" */
export const normalize = (s: string) => s.toUpperCase().replace(/[\s\-_/.]+/g, '')

/** Split a search query into normalised words. */
export const tokenize = (q: string) => q.trim().split(/\s+/).map(normalize).filter(Boolean)

/** Turn any label into a URL/id-safe slug. */
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
