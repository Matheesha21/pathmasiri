/**
 * Contract for the future admin backend. The public site only needs the read side
 * (product/machinery services); the admin implements the full interface against the API.
 */
import type { Brand, Inquiry, InquiryStatus, Machine, Part, SupplierPrice } from '../types'
import type { ProductImportRow } from '../../products/schemas/productImport.schema'

export interface AdminRepository {
  // Spare parts
  listParts(): Promise<Part[]>
  createPart(part: Omit<Part, 'id'>): Promise<Part>
  updatePart(id: string, patch: Partial<Part>): Promise<Part>
  deletePart(id: string): Promise<void>
  uploadPartImage(id: string, file: File): Promise<string>

  // Brands & models
  createBrand(brand: Brand): Promise<Brand>
  createMachine(machine: Omit<Machine, 'id'>): Promise<Machine>

  // Bulk import (CSV / Excel)
  importProducts(rows: ProductImportRow[]): Promise<{ created: number; updated: number }>

  // Private supplier pricing
  listSupplierPrices(partNumber?: string): Promise<SupplierPrice[]>

  // Customer inquiries
  listInquiries(): Promise<Inquiry[]>
  setInquiryStatus(id: string, status: InquiryStatus): Promise<void>
}
