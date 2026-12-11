import React from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'

import { SiteHeader } from '../shared/components/layout/SiteHeader'
import { SiteFooter } from '../shared/components/layout/SiteFooter'
import { brands } from '../shared/features/brands/data/brands'
import { whatsappLink } from '../shared/features/inquiries/services/inquiryService'
import { brandStats } from '../shared/features/brands/services/brandService'
import { catalogueStats } from '../shared/features/products/services/productService'
import type { Navigate } from '../shared/app/routes'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Brands(props: Props) {
  const { intro, onNavigate } = { ...args, ...props }

  return (
    <div className="min-h-full bg-paper">
      <SiteHeader active="brands" onNavigate={onNavigate} />

      <main>
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:py-20">
            <div>
              <h1 className="font-display text-5xl font-bold sm:text-6xl">Machinery Brands</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel">{intro}</p>
            </div>
            <dl className="grid grid-cols-3 gap-6 lg:justify-self-end">
              <Fact value={catalogueStats.brands} label="Brands" />
              <Fact value={catalogueStats.models} label="Models listed" />
              <Fact value={catalogueStats.partNumbers} label="Part numbers" />
            </dl>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
          <ul>
            {brands.map((b) => {
              const { models, partNumbers } = brandStats(b.id)
              return (
                <li key={b.id} className="grid gap-5 border-b border-line py-10 md:grid-cols-[260px_1fr] md:gap-10">
                  <div>
                    <h2 className="font-display text-4xl font-bold tracking-wide">{b.name}</h2>
                    <p className="mt-1 text-steel">
                      {models.length} model{models.length === 1 ? '' : 's'} · {partNumbers} part numbers
                    </p>
                    <button
                      onClick={() => onNavigate?.('catalogue', { brand: b.id })}
                      className="mt-4 inline-flex items-center gap-1.5 font-semibold text-ink hover:text-brand-dark"
                    >
                      View {b.name} parts <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  <ul className="grid content-start gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {models.map((m) => (
                      <li key={m.id}>
                        <button
                          onClick={() => onNavigate?.('catalogue', { query: `${b.name} ${m.model}` })}
                          className="group flex w-full items-center justify-between gap-3 rounded-lg border border-line px-4 py-3 text-left transition-colors duration-150 hover:border-ink"
                        >
                          <span className="min-w-0">
                            <span className="block font-display text-xl font-semibold">{m.model}</span>
                            <span className="block text-sm text-steel">
                              {m.engine ? `Engine ${m.engine}` : 'Engine not specified'} · {m.filters.length} filters
                            </span>
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-steel transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="mx-auto max-w-7xl px-5 pt-10 pb-20 sm:px-8">
          <div className="flex flex-col gap-6 rounded-xl bg-ink p-8 text-paper md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold">Your machine not listed?</h2>
              <p className="mt-2 text-paper/70">
                We’re adding brands and models as we import new ranges. Send us the make, model and serial number and
                we’ll source the part.
              </p>
            </div>
            <a
              href={whatsappLink('Hello Pathmasiri Enterprises, my machine is not listed. Make/model/serial: ')}
              target="_blank"
              rel="noreferrer"
              className="flex h-12 items-center justify-center gap-2 rounded-md bg-brand px-6 font-semibold whitespace-nowrap text-ink transition-colors duration-150 hover:bg-brand-dark"
            >
              <MessageCircle className="h-5 w-5" /> Ask on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  intro:
    'We supply spare parts for the machines working on Sri Lankan sites. Pick your model to see every compatible filter part number we list.',
}

export const argTypes = {
  intro: { control: 'text' },
}

function Fact({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <dd className="font-display text-5xl font-bold text-brand tabular-nums">{value}</dd>
      <dt className="text-sm text-steel">{label}</dt>
    </div>
  )
}
