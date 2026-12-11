import type { BrandId } from '../../brands/data/brands'
import type { CategoryId } from '../../categories/data/categories'

export type Availability = 'on-request' | 'in-stock' | 'out-of-stock'

export interface Compatibility {
  brand: BrandId
  model: string
  sourceModel?: string
  engine?: string
}

export interface Part {
  id: string
  partNumber: string
  categoryId: CategoryId
  name: string
  description: string
  image: string
  compatibility: Compatibility[]
  availability: Availability
  source: string
}

export interface ProductSearchParams {
  query?: string
  brand?: BrandId | 'all'
  model?: string | 'all'
  category?: CategoryId | 'all'
}
