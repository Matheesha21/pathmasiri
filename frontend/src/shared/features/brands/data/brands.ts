/**
 * Machinery brands the catalogue supports. Add a brand here (or, later, through the admin)
 * and every page — brand grid, filters, search — picks it up.
 */
export type BrandId = 'cat' | 'komatsu' | 'doosan' | 'volvo' | 'sumitomo' | 'kobelco' | 'hitachi' | (string & {})

export interface Brand {
  id: BrandId
  name: string
  /** Short display mark used where we can't show the manufacturer's logo */
  mark: string
}

export const brands: Brand[] = [
  { id: 'cat', name: 'CAT', mark: 'CAT' },
  { id: 'komatsu', name: 'KOMATSU', mark: 'KOMATSU' },
  { id: 'doosan', name: 'DOOSAN', mark: 'DOOSAN' },
  { id: 'volvo', name: 'VOLVO', mark: 'VOLVO' },
  { id: 'sumitomo', name: 'SUMITOMO', mark: 'SUMITOMO' },
  { id: 'kobelco', name: 'KOBELCO', mark: 'KOBELCO' },
  { id: 'hitachi', name: 'HITACHI', mark: 'HITACHI' },
]

export function brandName(id: BrandId) {
  return brands.find((b) => b.id === id)?.name ?? String(id).toUpperCase()
}
