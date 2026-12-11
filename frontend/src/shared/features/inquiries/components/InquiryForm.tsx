import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, X } from 'lucide-react'

import { Field, inputClass } from '../../../components/forms/Field'
import { Button } from '../../../components/ui/Button'
import { WhatsAppButton } from '../../../components/shared/WhatsAppButton'
import { brands } from '../../brands/data/brands'
import { inquiryToWhatsappText, submitInquiry } from '../services/inquiryService'
import { validateInquiry, type InquiryErrors, type InquiryInput } from '../../../lib/validations/inquiry'

interface Props {
  sent?: boolean
  initialParts?: string[]
  whatsappNumber?: string
  onBrowse?: () => void
}

const EMPTY = { name: '', contact: '', email: '', brand: '', model: '', message: '' }

export function InquiryForm({ sent: sentProp = false, initialParts = [], whatsappNumber, onBrowse }: Props) {
  const [sent, setSent] = useState(sentProp)
  const [parts, setParts] = useState<string[]>(initialParts)
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [sending, setSending] = useState(false)

  useEffect(() => setSent(sentProp), [sentProp])
  useEffect(() => setParts(initialParts), [initialParts])

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const r = validateInquiry({ ...form, parts })
    if ('errors' in r) return setErrors(r.errors)
    setSending(true)
    await submitInquiry(r.data as InquiryInput)
    setSending(false)
    setSent(true)
    setForm(EMPTY)
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="flex min-h-[420px] flex-col items-start justify-center"
        >
          <CheckCircle2 className="h-10 w-10 text-cyan-dark" />
          <h2 id="inquiry-heading" className="mt-4 font-display text-4xl font-bold">Inquiry sent</h2>
          <p className="mt-2 max-w-md text-lg text-steel">Thank you. Our team will reply with part availability and a quotation.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="dark" size="lg" onClick={onBrowse}>Back to catalogue</Button>
            <Button variant="outline" size="lg" onClick={() => setSent(false)}>Send another inquiry</Button>
          </div>
        </motion.div>
      ) : (
        <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} onSubmit={submit} noValidate>
          <h2 id="inquiry-heading" className="font-display text-3xl font-bold">Parts inquiry</h2>

          {parts.length > 0 && (
            <div className="mt-5 rounded-lg bg-mist p-4">
              <p className="text-sm font-semibold">Parts in this inquiry</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {parts.map((pn) => (
                  <li key={pn} className="flex items-center gap-1.5 rounded bg-paper py-1 pr-1.5 pl-2.5 font-mono text-sm font-semibold">
                    {pn}
                    <button type="button" onClick={() => setParts((l) => l.filter((x) => x !== pn))} aria-label={`Remove ${pn}`} className="text-steel hover:text-ink">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Your name" required error={errors.name}>
              <input value={form.name} onChange={set('name')} aria-invalid={!!errors.name} className={inputClass} autoComplete="name" />
            </Field>
            <Field label="Phone / WhatsApp" required error={errors.contact}>
              <input value={form.contact} onChange={set('contact')} aria-invalid={!!errors.contact} className={inputClass} inputMode="tel" autoComplete="tel" />
            </Field>
            <Field label="Email" error={errors.email} className="sm:col-span-2">
              <input type="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} className={inputClass} autoComplete="email" />
            </Field>
            <Field label="Machine brand">
              <select value={form.brand} onChange={set('brand')} className={inputClass}>
                <option value="">Select brand</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.name}>{b.name}</option>
                ))}
                <option value="Other">Other</option>
              </select>
            </Field>
            <Field label="Machine model">
              <input value={form.model} onChange={set('model')} placeholder="e.g. 320D" className={inputClass} />
            </Field>
            <Field label="What do you need?" className="sm:col-span-2">
              <textarea
                rows={4}
                value={form.message}
                onChange={set('message')}
                placeholder="Part names, part numbers, quantities or serial number"
                className={`${inputClass} h-auto py-3`}
              />
            </Field>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button variant="dark" size="lg" disabled={sending}>
              {sending ? 'Sending…' : 'Send inquiry'}
            </Button>
            <WhatsAppButton variant="cyan" message={inquiryToWhatsappText({ ...form, parts })} number={whatsappNumber}>
              Send via WhatsApp instead
            </WhatsAppButton>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
