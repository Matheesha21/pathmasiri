import { company } from '../../../config/company'
import { apiClient } from '../../../lib/api/client'
import type { InquiryInput } from '../../../lib/validations/inquiry'

/** Build a wa.me link with a prefilled message. */
export function whatsappLink(message: string, number: string = company.whatsapp) {
  return `https://wa.me/${number.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`
}

/** Compose the WhatsApp text for an inquiry form. */
export function inquiryToWhatsappText(input: Partial<InquiryInput>) {
  return [
    `Hello ${company.name},`,
    input.name && `Name: ${input.name}`,
    (input.brand || input.model) && `Machine: ${[input.brand, input.model].filter(Boolean).join(' ')}`,
    input.parts?.length && `Parts: ${input.parts.join(', ')}`,
    input.message,
  ]
    .filter(Boolean)
    .join('\n')
}

/**
 * Submit an inquiry. Without an API configured it resolves locally so the UI flow works;
 * once the backend exists, set the API base URL and this posts to /inquiries.
 */
export async function submitInquiry(input: InquiryInput) {
  if (!apiClient.isConfigured) return { ok: true as const, id: `local-${Date.now()}` }
  return apiClient.post<{ ok: true; id: string }>('/inquiries', input)
}
