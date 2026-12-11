/**
 * Machinery service — machine models and their listed filters.
 * Reads the static PDF extraction today; swap `machineFilters` for an API call later.
 */
import { brandName, type BrandId } from '../../brands/data/brands'
import {
  machineFilters,
  type FilterCategoryId,
  type MachineFilterRecord,
} from '../data/lefongFilters'
import type { Machine, MachineSearchParams } from '../types'
import { normalize, slugify, tokenize } from '../../../lib/utils/normalize'

export const FILTER_ORDER: FilterCategoryId[] = [
  'air', 'oil', 'fuel', 'fuel-water-separator', 'hydraulic', 'suction', 'pilot', 'cabin', 'breather',
]

function toMachine(r: MachineFilterRecord): Machine {
  const filters: Machine['filters'] = []
  for (const cat of FILTER_ORDER) {
    for (const pn of r.filters[cat] ?? []) filters.push({ categoryId: cat, partNumber: pn })
  }
  return {
    id: slugify(`${r.brand}-${r.model}`),
    brand: r.brand,
    model: r.model,
    sourceModel: r.sourceModel,
    engine: r.engine,
    note: r.note,
    filters,
  }
}

export const machines: Machine[] = machineFilters.map(toMachine)

/** Machines a query names — e.g. "CAT 320D". Exact model matches come first. */
export function searchMachines({ query = '', brand = 'all', model = 'all' }: MachineSearchParams): Machine[] {
  const t = tokenize(query)
  if (!t.length && model === 'all') return []
  const hits = machines.filter((m) => {
    if (brand !== 'all' && m.brand !== brand) return false
    if (model !== 'all') return m.model === model
    const fields = [brandName(m.brand), m.model, m.sourceModel ?? '', m.engine ?? ''].map(normalize)
    // a machine match needs at least one word to hit the model itself
    const hitsModel = t.some((tok) => normalize(m.model).includes(tok) || normalize(m.sourceModel ?? '').includes(tok))
    return hitsModel && t.every((tok) => fields.some((f) => f.includes(tok)))
  })
  const exact = (m: Machine) => t.some((tok) => tok === normalize(m.model) || tok === normalize(m.sourceModel ?? ''))
  return hits.sort((a, b) => Number(exact(b)) - Number(exact(a)))
}

export function modelsForBrand(brand: BrandId | 'all') {
  return machines.filter((m) => brand === 'all' || m.brand === brand).map((m) => m.model)
}
