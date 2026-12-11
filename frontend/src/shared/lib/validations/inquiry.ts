import { z } from 'zod'

export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  contact: z
    .string()
    .trim()
    .regex(/^[+0-9\s()-]{7,}$/, 'Enter a phone or WhatsApp number'),
  email: z.union([z.literal(''), z.string().email('Enter a valid email')]),
  brand: z.string(),
  model: z.string(),
  message: z.string().max(2000),
  parts: z.array(z.string()),
})

export type InquiryInput = z.infer<typeof inquirySchema>
export type InquiryErrors = Partial<Record<keyof InquiryInput, string>>

export function validateInquiry(input: InquiryInput): { ok: true; data: InquiryInput } | { ok: false; errors: InquiryErrors } {
  const r = inquirySchema.safeParse(input)
  if (r.success) return { ok: true, data: r.data }
  const errors: InquiryErrors = {}
  for (const issue of r.error.issues) {
    const k = issue.path[0] as keyof InquiryInput
    if (!errors[k]) errors[k] = issue.message
  }
  return { ok: false, errors }
}
