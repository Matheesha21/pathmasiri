import React from 'react'
import { Facebook, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'

import { company } from '../../../config/company'
import { whatsappLink } from '../services/inquiryService'

interface Props {
  phone: string
  whatsapp: string
  email: string
  address: string
}

export function ContactDetails({ phone, whatsapp, email, address }: Props) {
  return (
    <aside className="flex flex-col gap-6">
      <a
        href={whatsappLink('Hello Pathmasiri Enterprises, I would like to enquire about spare parts.', whatsapp)}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-4 rounded-xl bg-brand p-6 text-ink transition-colors duration-150 hover:bg-brand-dark"
      >
        <MessageCircle className="h-9 w-9 shrink-0" />
        <span>
          <span className="block font-display text-2xl font-bold">Chat on WhatsApp</span>
          <span className="block text-ink/75">Quickest reply for part numbers</span>
        </span>
      </a>

      <div className="rounded-xl bg-paper p-6">
        <h2 className="font-display text-2xl font-bold">Contact details</h2>
        <ul className="mt-4 divide-y divide-line">
          <Detail icon={Phone} label="Phone" value={phone} href={`tel:${phone.replace(/\s/g, '')}`} />
          <Detail icon={Mail} label="Email" value={email} href={`mailto:${email}`} />
          <Detail icon={MapPin} label="Address" value={address} />
          <Detail icon={Facebook} label="Facebook" value="facebook.com/pathmasirient" href={company.facebook} />
        </ul>
        <p className="mt-4 text-sm text-steel">{company.hours}</p>
      </div>
    </aside>
  )
}

function Detail({ icon: Icon, label, value, href }: { icon: typeof Phone; label: string; value: string; href?: string }) {
  const body = (
    <>
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-dark" />
      <span className="min-w-0">
        <span className="block text-sm text-steel">{label}</span>
        <span className="block font-semibold break-words">{value}</span>
      </span>
    </>
  )
  return (
    <li>
      {href ? (
        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex gap-3 py-3 hover:text-brand-dark">
          {body}
        </a>
      ) : (
        <div className="flex gap-3 py-3">{body}</div>
      )}
    </li>
  )
}
