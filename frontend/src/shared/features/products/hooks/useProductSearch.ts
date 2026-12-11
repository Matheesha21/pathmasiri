import { useEffect, useMemo, useState } from 'react'

import type { BrandId } from '../../brands/data/brands'
import { categoryById, type CategoryId } from '../../categories/data/categories'
import { modelsForBrand, searchMachines } from '../../machinery/services/machineryService'
import { searchParts } from '../services/productService'

interface Initial {
  query: string
  brand: string
  category: string
}

/** All catalogue search state in one place: query, brand, model, category, and the derived results. */
export function useProductSearch(initial: Initial) {
  const [query, setQuery] = useState(initial.query)
  const [brand, setBrandRaw] = useState<BrandId | 'all'>(initial.brand)
  const [model, setModel] = useState('all')
  const [category, setCategory] = useState(initial.category)

  // keep in step when the caller's initial values change (e.g. canvas controls)
  useEffect(() => setQuery(initial.query), [initial.query])
  useEffect(() => setBrandRaw(initial.brand), [initial.brand])
  useEffect(() => setCategory(initial.category), [initial.category])

  const setBrand = (b: string) => {
    setBrandRaw(b)
    setModel('all')
  }

  const cat = category !== 'all' ? categoryById(category as CategoryId) : undefined
  const results = useMemo(
    () => searchParts({ query, brand, model, category: category as CategoryId | 'all' }),
    [query, brand, model, category],
  )
  const machineHits = useMemo(() => searchMachines({ query, brand, model }), [query, brand, model])
  const models = useMemo(() => modelsForBrand(brand), [brand])

  const clear = () => {
    setQuery('')
    setBrand('all')
    setCategory('all')
  }

  return {
    query, setQuery,
    brand, setBrand,
    model, setModel,
    category, setCategory,
    categoryInfo: cat,
    sourcedToOrder: cat?.group === 'Machine Parts',
    results,
    machineHits,
    models,
    isFiltered: Boolean(query) || brand !== 'all' || model !== 'all' || category !== 'all',
    clear,
  }
}
