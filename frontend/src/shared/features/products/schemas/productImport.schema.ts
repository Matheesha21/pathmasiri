import { z } from 'zod'

/**
 * One row of a CSV / Excel product import — the same shape as the Lefong PDF extraction,
 * so supplier sheets can be uploaded through the admin.
 *
 * brand,model,engine,category,part_number,description,availability
 * CAT,320D,,air,FK-4013AB,,on-request
 */
export const productImportRowSchema = z.object({
  brand: z.string().trim().min(1).transform((s) => s.toLowerCase()),
  model: z.string().trim().min(1),
  engine: z.string().trim().optional().default(''),
  category: z.enum([
    'air', 'hydraulic', 'oil', 'fuel', 'fuel-water-separator', 'suction', 'pilot', 'cabin', 'breather',
    'engine', 'hydraulic-components', 'electrical', 'undercarriage', 'transmission', 'other',
  ]),
  part_number: z.string().trim().min(1).transform((s) => s.toUpperCase()),
  description: z.string().trim().optional().default(''),
  availability: z.enum(['on-request', 'in-stock', 'out-of-stock']).default('on-request'),
})

export type ProductImportRow = z.infer<typeof productImportRowSchema>

/** Validate every row; returns the good rows and a list of row-level errors for the admin to fix. */
export function validateImport(rows: unknown[]) {
  const valid: ProductImportRow[] = []
  const errors: { row: number; message: string }[] = []
  rows.forEach((raw, i) => {
    const r = productImportRowSchema.safeParse(raw)
    if (r.success) valid.push(r.data)
    else errors.push({ row: i + 2, message: r.error.issues.map((x) => `${x.path.join('.')}: ${x.message}`).join('; ') })
  })
  return { valid, errors }
}
