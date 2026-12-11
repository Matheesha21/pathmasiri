import React from 'react'
import { Facebook, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'

import { brands } from '../../features/brands/data/brands'
import { company } from '../../config/company'
import { whatsappLink } from '../../features/inquiries/services/inquiryService'
import { navItems, type Navigate } from '../../app/routes'

export function SiteFooter({ onNavigate }: { onNavigate?: Navigate }) {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-16 w-16 items-center justify-center rounded-lg bg-paper">
              <img src={company.logo} alt="" className="h-14 w-14 object-contain" />
            </span>
            <span className="font-display text-2xl leading-none font-bold tracking-wide">
              PATHMASIRI
              <span className="block text-sm tracking-[0.2em] text-steel-light">ENTERPRISES</span>
            </span>
          </div>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-steel-light">{company.tagline}</p>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-[0.15em] text-steel-light">PAGES</h2>
          <ul className="mt-4 space-y-2.5">
            {navItems.map((n) => (
              <li key={n.id}>
                <button onClick={() => onNavigate?.(n.id)} className="text-[15px] text-paper/85 transition-colors duration-150 hover:text-brand">
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-[0.15em] text-steel-light">BRANDS</h2>
          <ul className="mt-4 space-y-2.5">
            {brands.map((b) => (
              <li key={b.id}>
                <button
                  onClick={() => onNavigate?.('catalogue', { brand: b.id })}
                  className="text-[15px] text-paper/85 transition-colors duration-150 hover:text-brand"
                >
                  {b.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-[0.15em] text-steel-light">CONTACT</h2>
          <ul className="mt-4 space-y-3 text-[15px] text-paper/85">
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{company.phone}</li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{company.email}</li>
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{company.address}</li>
          </ul>
          <div className="mt-6 flex gap-2">
            <a
              href={whatsappLink('Hello Pathmasiri Enterprises, I would like to enquire about spare parts.')}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 items-center gap-2 rounded-md bg-cyan px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-paper"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href={company.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Pathmasiri Enterprises on Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-line-dark transition-colors duration-150 hover:border-paper"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-line-dark">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-steel-light sm:flex-row sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Pathmasiri Enterprises, {company.country}.</p>
          <p>Brand names are used only to identify machine compatibility.</p>
        </div>
      </div>
    </footer>
  )
}
