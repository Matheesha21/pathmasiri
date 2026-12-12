import React from 'react'

import type { Navigate } from '../shared/app/routes'
import { SiteHeader } from '../shared/components/layout/SiteHeader'
import { SiteFooter } from '../shared/components/layout/SiteFooter'
import { InquiryForm } from '../shared/features/inquiries/components/InquiryForm'
import { ContactDetails } from '../shared/features/inquiries/components/ContactDetails'

type Props = Omit<Partial<typeof args>, 'inquiry'> & { inquiry?: string[]; onNavigate?: Navigate }

export default function Contact(props: Props) {
  const p = { ...args, ...props }
  const { phone, whatsapp, email, address, onNavigate } = p

  return (
    <div className="min-h-full bg-mist">
      <SiteHeader active="contact" onNavigate={onNavigate} />

      <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <h1 className="font-display text-5xl font-bold sm:text-6xl">Contact Us</h1>
        <p className="mt-3 max-w-xl text-lg text-steel">
          Send your machine model or part numbers. The fastest way to reach us is WhatsApp.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <section className="rounded-xl bg-paper p-6 sm:p-8" aria-labelledby="inquiry-heading">
            <InquiryForm
              sent={p.state === 'sent'}
              initialParts={p.inquiry ?? NONE}
              whatsappNumber={whatsapp}
              onBrowse={() => onNavigate?.('catalogue')}
            />
          </section>
          <ContactDetails phone={phone} whatsapp={whatsapp} email={email} address={address} />
        </div>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  state: 'default',
  inquiry: [],
  phone: '+94 70 283 8356',
  whatsapp: '94702838356',
  email: 'pathmasirient@yahoo.com',
  address: 'Sri Lanka',
}

export const argTypes = {
  state: { control: 'radio', options: ['default', 'sent'] },
  phone: { control: 'text' },
  whatsapp: { control: 'text' },
  email: { control: 'text' },
  address: { control: 'text' },
}

const NONE: string[] = []
