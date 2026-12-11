import React, { useEffect, useRef, useState } from 'react'

import Home from '../cRQe3YZDHb8MUoXyAUp1aa.frame'
import Catalogue from '../tTVRAEgMY3YNDnTsvUKrqr.frame'
import Brands from '../aghCn73nwix3tWVs3rWa2T.frame'
import Solutions from '../pWjpFpfe5a3iXtZ8h8rjrz.frame'
import About from '../qU1ALRP59493krVTmFNXL3.frame'
import Contact from '../iJ3TjZeJE8QRCYTXwbkLuS.frame'

import type { NavParams, PageId } from '../shared/app/routes'

const FRAME: Record<PageId, string> = {
  home: 'cRQe3YZDHb8MUoXyAUp1aa',
  catalogue: 'tTVRAEgMY3YNDnTsvUKrqr',
  brands: 'aghCn73nwix3tWVs3rWa2T',
  solutions: 'pWjpFpfe5a3iXtZ8h8rjrz',
  about: 'qU1ALRP59493krVTmFNXL3',
  contact: 'iJ3TjZeJE8QRCYTXwbkLuS',
}

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

type Props = { start?: string }

export default function Prototype({ start }: Props) {
  const initial = (Object.keys(FRAME) as PageId[]).find((k) => FRAME[k] === start) ?? 'home'
  const [page, setPage] = useState<PageId>(initial)
  const [params, setParams] = useState<NavParams>({})
  const top = useRef<HTMLDivElement>(null)

  const navigate = (next: PageId, p: NavParams = {}) => {
    setParams(p)
    setPage(next)
  }

  useEffect(() => {
    top.current?.scrollIntoView({ block: 'start' })
  }, [page, params])

  return (
    <div ref={top}>
      {page === 'home' && <Home onNavigate={navigate} />}
      {page === 'catalogue' && (
        <Catalogue
          key={JSON.stringify(params)}
          query={params.query ?? ''}
          brand={params.brand ?? 'all'}
          category={params.category ?? 'all'}
          openPart=""
          onNavigate={navigate}
        />
      )}
      {page === 'brands' && <Brands onNavigate={navigate} />}
      {page === 'solutions' && <Solutions onNavigate={navigate} />}
      {page === 'about' && <About onNavigate={navigate} />}
      {page === 'contact' && <Contact state="default" inquiry={params.inquiry ?? []} onNavigate={navigate} />}
    </div>
  )
}
