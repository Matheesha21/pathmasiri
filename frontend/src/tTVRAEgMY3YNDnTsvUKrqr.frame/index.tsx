import React, { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'

import type { Navigate } from '../shared/app/routes'
import { SiteHeader } from '../shared/components/layout/SiteHeader'
import { SiteFooter } from '../shared/components/layout/SiteFooter'
import { Select } from '../shared/components/ui/Select'
import { Button } from '../shared/components/ui/Button'
import { brands, brandName } from '../shared/features/brands/data/brands'
import { CategoryList } from '../shared/features/categories/components/CategoryList'
import { MachineMatch } from '../shared/features/machinery/components/MachineMatch'
import { PartCard } from '../shared/features/products/components/PartCard'
import { PartDrawer } from '../shared/features/products/components/PartDrawer'
import { NoResults, SourcedToOrder } from '../shared/features/products/components/CatalogueEmptyStates'
import { useProductSearch } from '../shared/features/products/hooks/useProductSearch'
import { findPart } from '../shared/features/products/services/productService'
import { InquiryTray } from '../shared/features/inquiries/components/InquiryTray'
import { useInquiryList } from '../shared/features/inquiries/hooks/useInquiryList'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

const PAGE = 24

export default function SpareParts(props: Props) {
  const p = { ...args, ...props }
  const { onNavigate } = p
  const s = useProductSearch({ query: p.query, brand: p.brand, category: p.category })
  const inquiry = useInquiryList()
  const [openId, setOpenId] = useState(p.openPart)
  const [shown, setShown] = useState(PAGE)
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => setOpenId(p.openPart), [p.openPart])
  useEffect(() => setShown(PAGE), [s.query, s.brand, s.model, s.category])

  const openPart = openId ? findPart(openId) : undefined
  const cat = s.categoryInfo

  return (
    <div className="min-h-full bg-mist">
      <SiteHeader active="catalogue" onNavigate={onNavigate} />

      <main>
        {/* Search band */}
        <section className="bg-ink">
          <div className="mx-auto max-w-7xl px-5 pt-12 pb-10 sm:px-8">
            <h1 className="font-display text-4xl font-bold text-paper sm:text-5xl">Spare Parts Catalogue</h1>
            <p className="mt-2 max-w-2xl text-paper/70">Search by machine brand, model, part name or part number.</p>

            <form
              onSubmit={(e) => e.preventDefault()}
              role="search"
              className="mt-8 grid gap-2 rounded-lg bg-paper p-2 md:grid-cols-[1fr_170px_190px] lg:grid-cols-[1fr_170px_190px]"
            >
              <label className="flex min-w-0 items-center gap-3 px-3">
                <Search className="h-5 w-5 shrink-0 text-steel" />
                <span className="sr-only">Search</span>
                <input
                  value={s.query}
                  onChange={(e) => s.setQuery(e.target.value)}
                  placeholder="e.g. CAT 320D, PC200-8, oil filter, FY-5028"
                  className="h-12 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-steel"
                />
                {s.query && (
                  <button type="button" onClick={() => s.setQuery('')} aria-label="Clear search" className="text-steel hover:text-ink">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </label>
              <Select
                label="Brand"
                value={s.brand}
                onChange={s.setBrand}
                options={[{ value: 'all', label: 'All brands' }, ...brands.map((b) => ({ value: b.id, label: b.name }))]}
              />
              <Select
                label="Model"
                value={s.model}
                onChange={s.setModel}
                options={[{ value: 'all', label: 'All models' }, ...s.models.map((m) => ({ value: m, label: m }))]}
              />
              <Button type="button" variant="outline" size="lg" onClick={() => setFiltersOpen(true)} className="md:col-span-3 lg:hidden">
                <SlidersHorizontal className="h-4 w-4" /> Category{cat ? `: ${cat.name}` : ''}
              </Button>
            </form>
          </div>
        </section>

        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[240px_1fr]">
          <aside className={`${filtersOpen ? 'fixed inset-0 z-50 overflow-y-auto bg-paper p-6' : 'hidden'} lg:static lg:block lg:bg-transparent lg:p-0`}>
            <div className="mb-4 flex items-center justify-between lg:hidden">
              <h2 className="font-display text-2xl font-bold">Category</h2>
              <button onClick={() => setFiltersOpen(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <CategoryList
              value={s.category}
              onChange={(c) => {
                s.setCategory(c)
                setFiltersOpen(false)
              }}
            />
          </aside>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-steel">
                <span className="font-semibold text-ink">{s.sourcedToOrder ? 0 : s.results.length}</span>{' '}
                {cat ? cat.name.toLowerCase() : 'parts'}
                {s.brand !== 'all' && <> for <span className="font-semibold text-ink">{brandName(s.brand)}</span></>}
                {s.model !== 'all' && <> <span className="font-semibold text-ink">{s.model}</span></>}
                {s.query && <> matching “<span className="font-semibold text-ink">{s.query}</span>”</>}
              </p>
              {s.isFiltered && (
                <button onClick={s.clear} className="text-sm font-semibold text-steel underline-offset-4 hover:text-ink hover:underline">
                  Clear all filters
                </button>
              )}
            </div>

            {!s.sourcedToOrder && s.machineHits.length > 0 && (
              <MachineMatch
                className="mt-5"
                machines={s.machineHits}
                inquiry={inquiry.items}
                onAddAll={inquiry.addMany}
                onOpenPart={setOpenId}
                onPickModel={(m) => s.setQuery(`${brandName(m.brand)} ${m.model}`)}
              />
            )}

            {s.sourcedToOrder && cat ? (
              <SourcedToOrder name={cat.name} image={cat.image} onInquire={() => onNavigate?.('contact')} />
            ) : s.results.length === 0 ? (
              <NoResults query={s.query} onClear={s.clear} />
            ) : (
              <>
                {s.machineHits.length > 0 && <h2 className="mt-10 font-display text-2xl font-bold">All matching parts</h2>}
                <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {s.results.slice(0, shown).map((part) => (
                    <li key={part.id} className="flex">
                      <PartCard
                        part={part}
                        inInquiry={inquiry.has(part.partNumber)}
                        onOpen={() => setOpenId(part.partNumber)}
                        onToggleInquiry={() => inquiry.toggle(part.partNumber)}
                      />
                    </li>
                  ))}
                </ul>
                {s.results.length > shown && (
                  <div className="mt-8 text-center">
                    <Button variant="outline" className="bg-paper" onClick={() => setShown((n) => n + PAGE)}>
                      Show more ({s.results.length - shown} remaining)
                    </Button>
                  </div>
                )}
              </>
            )}

            <p className="mt-10 text-sm text-steel">
              Filter cross-reference from supplier catalogue. Images are representative of the category — always confirm
              with your machine’s serial number before ordering.
            </p>
          </div>
        </div>
      </main>

      <SiteFooter onNavigate={onNavigate} />

      <AnimatePresence>
        {openPart && (
          <PartDrawer
            part={openPart}
            inInquiry={inquiry.has(openPart.partNumber)}
            onToggleInquiry={() => inquiry.toggle(openPart.partNumber)}
            onClose={() => setOpenId('')}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {inquiry.items.length > 0 && (
          <InquiryTray items={inquiry.items} onRemove={inquiry.remove} onSend={() => onNavigate?.('contact', { inquiry: inquiry.items })} />
        )}
      </AnimatePresence>
    </div>
  )
}

export const args = {
  query: 'CAT 320D',
  brand: 'all',
  category: 'all',
  openPart: '',
}

export const argTypes = {
  query: { control: 'text' },
  brand: { control: 'select', options: ['all', 'cat', 'komatsu', 'doosan', 'volvo', 'sumitomo', 'kobelco', 'hitachi'] },
  category: {
    control: 'select',
    options: ['all', 'air', 'hydraulic', 'oil', 'fuel', 'fuel-water-separator', 'suction', 'pilot', 'cabin', 'breather', 'engine', 'hydraulic-components', 'electrical', 'undercarriage', 'transmission', 'other'],
  },
  openPart: { control: 'text' },
}
