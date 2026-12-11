import type { BrandId } from '../data/brands'
import { machines } from '../../machinery/services/machineryService'

export function brandStats(brand: BrandId) {
  const models = machines.filter((m) => m.brand === brand)
  const partNumbers = new Set(models.flatMap((m) => m.filters.map((f) => f.partNumber))).size
  return { models, partNumbers }
}
