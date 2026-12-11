import { images } from '../../../config/images'
import type { FilterCategoryId } from '../../machinery/data/lefongFilters'

export type CategoryId =
  | FilterCategoryId
  | 'engine'
  | 'hydraulic-components'
  | 'electrical'
  | 'undercarriage'
  | 'transmission'
  | 'other'

export interface Category {
  id: CategoryId
  name: string
  group: 'Filters' | 'Machine Parts'
  image: string
}

const IMG = {
  air: images.airFilter,
  spinOn: images.spinOnFilter,
  hydraulic: images.hydraulicFilter,
  cabin: images.cabinFilter,
  engine: images.engineParts,
  undercarriage: images.undercarriage,
  warehouse: images.warehouse,
}

/** Images are representative of the category until product photos are uploaded through the admin. */
export const categories: Category[] = [
  { id: 'air', name: 'Air Filters', group: 'Filters', image: IMG.air },
  { id: 'hydraulic', name: 'Hydraulic Filters', group: 'Filters', image: IMG.hydraulic },
  { id: 'oil', name: 'Oil Filters', group: 'Filters', image: IMG.spinOn },
  { id: 'fuel', name: 'Fuel Filters', group: 'Filters', image: IMG.spinOn },
  { id: 'fuel-water-separator', name: 'Fuel Water Separators', group: 'Filters', image: IMG.spinOn },
  { id: 'suction', name: 'Suction Filters', group: 'Filters', image: IMG.hydraulic },
  { id: 'pilot', name: 'Pilot Filters', group: 'Filters', image: IMG.hydraulic },
  { id: 'cabin', name: 'Cabin Filters', group: 'Filters', image: IMG.cabin },
  { id: 'breather', name: 'Breather Filters', group: 'Filters', image: IMG.air },
  { id: 'engine', name: 'Engine Parts', group: 'Machine Parts', image: IMG.engine },
  { id: 'hydraulic-components', name: 'Hydraulic Components', group: 'Machine Parts', image: IMG.hydraulic },
  { id: 'electrical', name: 'Electrical Components', group: 'Machine Parts', image: IMG.warehouse },
  { id: 'undercarriage', name: 'Undercarriage Parts', group: 'Machine Parts', image: IMG.undercarriage },
  { id: 'transmission', name: 'Transmission Parts', group: 'Machine Parts', image: IMG.engine },
  { id: 'other', name: 'Other Spare Parts', group: 'Machine Parts', image: IMG.warehouse },
]

export function categoryName(id: CategoryId) {
  return categories.find((c) => c.id === id)?.name ?? id
}

export function categoryById(id: CategoryId) {
  return categories.find((c) => c.id === id)
}
