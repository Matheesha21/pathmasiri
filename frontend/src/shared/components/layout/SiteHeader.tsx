import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, Search, X } from 'lucide-react'

import { company } from '../../config/company'
import { navItems, type Navigate, type PageId } from '../../app/routes'

interface Props {
  active: PageId
  onNavigate?: Navigate
}

export function SiteHeader({ active, onNavigate }: Props) {
  const [open, setOpen] = useState(false)
  const go = (id: PageId) => {
    setOpen(false)
    onNavigate?.(id)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-6 px-5 sm:px-8">
        <button onClick={() => go('home')} className="flex shrink-0 items-center gap-2" aria-label="Pathmasiri Enterprises home">
          <img src={company.logo} alt="Pathmasiri Enterprises logo" className="h-16 w-16 object-contain" />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-xl font-bold tracking-wide text-ink">PATHMASIRI</span>
            <span className="font-display text-xs font-semibold tracking-[0.2em] text-steel">ENTERPRISES</span>
          </span>
        </button>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              aria-current={active === item.id ? 'page' : undefined}
              className={`relative whitespace-nowrap px-3 py-2 text-[15px] font-semibold transition-colors duration-150 ${
                active === item.id ? 'text-ink' : 'text-steel hover:text-ink'
              }`}
            >
              {item.label}
              {active === item.id && <span className="absolute inset-x-3 -bottom-[17px] h-[3px] bg-brand" />}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <button
            onClick={() => go('catalogue')}
            className="hidden h-10 items-center gap-2 rounded-md bg-ink px-4 text-sm font-semibold whitespace-nowrap text-paper transition-colors duration-150 hover:bg-ink-3 sm:flex"
          >
            <Search className="h-4 w-4" /> Find a part
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-line lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="border-t border-line bg-paper px-5 pb-5 lg:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`flex w-full items-center justify-between border-b border-line py-3.5 text-left font-display text-lg font-semibold ${
                  active === item.id ? 'text-brand-dark' : 'text-ink'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a href={`tel:${company.phone}`} className="mt-4 flex items-center gap-2 text-sm font-semibold text-steel">
              <Phone className="h-4 w-4" /> {company.phone}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
