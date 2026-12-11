/**
 * Product service. Every page reads products through these functions, never the raw data,
 * so the static source can later be swapped for an API / admin database without touching the UI.
 */
import { brands, brandName } from '../../brands/data/brands'
import { categories, categoryById, categoryName, type CategoryId } from '../../categories/data/categories'
import { LEFONG_SOURCE, type FilterCategoryId } from '../../machinery/data/lefongFilters'
import { FILTER_ORDER, machines } from '../../machinery/services/machineryService'
import type { Compatibility, Part, ProductSearchParams } from '../types'
import { normalize, slugify, tokenize } from '../../../lib/utils/normalize'

function buildParts(): Part[] {
  const map = new Map<string, Part>()
  for (const m of machines) {
    for (const f of m.filters) {
      const key = `${f.categoryId}:${f.partNumber}`
      let part = map.get(key)
      if (!part) {
        const cat = categoryById(f.categoryId)!
        part = {
          id: slugify(key),
          partNumber: f.partNumber,
          categoryId: f.categoryId,
          name: cat.name.replace(/s$/, ''),
          description: '',
          image: cat.image,
          compatibility: [],
          availability: 'on-request',
          source: LEFONG_SOURCE.supplier,
        }
        map.set(key, part)
      }
      part.compatibility.push({ brand: m.brand, model: m.model, sourceModel: m.sourceModel, engine: m.engine })
    }
  }
  return [...map.values()].map((p) => ({ ...p, description: describe(p) }))
}

function describe(p: Part) {
  const brandsUsed = [...new Set(p.compatibility.map((c) => brandName(c.brand)))]
  const n = p.compatibility.length
  return `${p.name} listed for ${n} machine model${n === 1 ? '' : 's'} (${brandsUsed.join(', ')}) in the ${LEFONG_SOURCE.supplier} cross-reference.`
}

export const parts: Part[] = buildParts().sort(
  (a, b) =>
    FILTER_ORDER.indexOf(a.categoryId as FilterCategoryId) - FILTER_ORDER.indexOf(b.categoryId as FilterCategoryId) ||
    a.partNumber.localeCompare(b.partNumber),
)

function compatFields(c: Compatibility, p: Part) {
  return [brandName(c.brand), c.model, c.sourceModel ?? '', c.engine ?? '', p.partNumber, categoryName(p.categoryId)].map(normalize)
}

/** A part matches when one of its compatible machines (plus the part's own number and category) satisfies every search word. */
export function searchParts({ query = '', brand = 'all', model = 'all', category = 'all' }: ProductSearchParams): Part[] {
  const t = tokenize(query)
  return parts.filter((p) => {
    if (category !== 'all' && p.categoryId !== category) return false
    return p.compatibility.some((c) => {
      if (brand !== 'all' && c.brand !== brand) return false
      if (model !== 'all' && c.model !== model) return false
      if (!t.length) return true
      const fields = compatFields(c, p)
      return t.every((tok) => fields.some((f) => f.includes(tok)))
    })
  })
}

export function findPart(idOrNumber: string) {
  return parts.find((x) => x.partNumber === idOrNumber || x.id === idOrNumber)
}

export function partCount(categoryId: CategoryId) {
  return parts.filter((p) => p.categoryId === categoryId).length
}

export const catalogueStats = {
  brands: brands.length,
  models: machines.length,
  partNumbers: new Set(parts.map((p) => p.partNumber)).size,
  filterCategories: new Set(parts.map((p) => p.categoryId)).size,
  categories: categories.length,
}
