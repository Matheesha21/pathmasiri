import React from 'react'

import { categories } from '../data/categories'
import { partCount, parts } from '../../products/services/productService'

interface Props {
  value: string
  onChange: (v: string) => void
}

export function CategoryList({ value, onChange }: Props) {
  const groups: ('Filters' | 'Machine Parts')[] = ['Filters', 'Machine Parts']
  return (
    <nav aria-label="Categories" className="space-y-7">
      <button
        onClick={() => onChange('all')}
        className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left font-semibold ${
          value === 'all' ? 'bg-ink text-paper' : 'text-ink hover:bg-paper'
        }`}
      >
        All parts <span className="text-sm tabular-nums opacity-60">{parts.length}</span>
      </button>
      {groups.map((g) => (
        <div key={g}>
          <h3 className="px-3 font-display text-sm font-semibold tracking-[0.12em] text-steel">{g.toUpperCase()}</h3>
          <ul className="mt-2 space-y-0.5">
            {categories
              .filter((c) => c.group === g)
              .map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => onChange(c.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-[15px] transition-colors duration-150 ${
                      value === c.id ? 'bg-ink font-semibold text-paper' : 'text-ink hover:bg-paper'
                    }`}
                  >
                    <span className="truncate">{c.name}</span>
                    <span className="shrink-0 text-xs tabular-nums opacity-60">{g === 'Filters' ? partCount(c.id) : 'On order'}</span>
                  </button>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
