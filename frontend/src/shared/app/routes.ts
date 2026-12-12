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

export const pagePaths: Record<PageId, string> = {
  home: '/pages/home/',
  catalogue: '/pages/spare-parts-catalogue/',
  brands: '/pages/machinery-brands/',
  solutions: '/pages/industrial-solutions/',
  about: '/pages/about-us/',
  contact: '/pages/contact-us/',
}

export const navigateBrowser: Navigate = (page, params = {}) => {
  const url = new URL(pagePaths[page], window.location.origin)

  if (params.query) url.searchParams.set('query', params.query)
  if (params.brand) url.searchParams.set('brand', params.brand)
  if (params.category) url.searchParams.set('category', params.category)
  if (params.inquiry?.length) url.searchParams.set('inquiry', params.inquiry.join(','))

  window.location.assign(`${url.pathname}${url.search}${url.hash}`)
}
