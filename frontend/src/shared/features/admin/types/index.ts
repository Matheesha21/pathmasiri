import type { Brand } from '../../brands/data/brands'
import type { Machine } from '../../machinery/types'
import type { Part } from '../../products/types'
import type { InquiryInput } from '../../../lib/validations/inquiry'

export type InquiryStatus = 'new' | 'quoted' | 'won' | 'closed'

export interface Inquiry extends InquiryInput {
  id: string
  createdAt: string
  channel: 'form' | 'whatsapp'
  status: InquiryStatus
}

/** Supplier cost — admin-only, never sent to the public site. */
export interface SupplierPrice {
  partNumber: string
  supplier: string
  unitPrice: number
  currency: 'USD' | 'LKR'
  quotedAt?: string
}

export type { Brand, Machine, Part }
