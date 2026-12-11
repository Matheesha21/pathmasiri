import type { BrandId } from '../../brands/data/brands'
import type { FilterCategoryId } from '../data/lefongFilters'

export interface Machine {
  id: string
  brand: BrandId
  model: string
  /** Model as written in the source document, when it differs */
  sourceModel?: string
  engine?: string
  /** Data-quality note for the admin to confirm */
  note?: string
  filters: { categoryId: FilterCategoryId; partNumber: string }[]
}

export interface MachineSearchParams {
  query?: string
  brand?: BrandId | 'all'
  model?: string | 'all'
}
