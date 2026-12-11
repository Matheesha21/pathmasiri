export type PageId = 'home' | 'catalogue' | 'brands' | 'solutions' | 'about' | 'contact'

export interface NavParams {
  query?: string
  brand?: string
  category?: string
  /** Part numbers the customer wants to enquire about */
  inquiry?: string[]
}

export type Navigate = (page: PageId, params?: NavParams) => void

export const navItems: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'catalogue', label: 'Spare Parts' },
  { id: 'brands', label: 'Brands' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
