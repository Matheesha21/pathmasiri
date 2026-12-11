import React from 'react'

import { brands, type BrandId } from '../data/brands'
import { brandStats } from '../services/brandService'

interface Props {
  onSelect?: (id: BrandId) => void
  className?: string
}

/** Brand wordmarks as buttons. Uses type, not manufacturer logos, to stay clear of trademark use. */
export function BrandStrip({ onSelect, className = '' }: Props) {
  return (
    <ul className={`grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4 lg:grid-cols-7 ${className}`}>
      {brands.map((b) => (
        <li key={b.id} className="bg-paper">
          <button
            onClick={() => onSelect?.(b.id)}
            className="group flex h-24 w-full flex-col items-center justify-center gap-1 transition-colors duration-150 hover:bg-ink"
          >
            <span className="font-display text-2xl font-bold tracking-wide text-ink transition-colors duration-150 group-hover:text-brand">
              {b.mark}
            </span>
            <span className="text-xs text-steel transition-colors duration-150 group-hover:text-paper/70">
              {brandStats(b.id).models.length} models
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
