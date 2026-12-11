import React from 'react'
import { Check, MessageCircle, Plus } from 'lucide-react'

import { brandName } from '../../brands/data/brands'
import { categoryName } from '../../categories/data/categories'
import { whatsappLink } from '../../inquiries/services/inquiryService'
import type { Part } from '../types'

interface Props {
  part: Part
  inInquiry: boolean
  onOpen: () => void
  onToggleInquiry: () => void
}

export function PartCard({ part, inInquiry, onOpen, onToggleInquiry }: Props) {
  const shown = part.compatibility.slice(0, 3)
  const more = part.compatibility.length - shown.length

  return (
    <article className="flex w-full flex-col overflow-hidden rounded-xl border border-line bg-paper">
      <button onClick={onOpen} className="group relative block aspect-[4/3] overflow-hidden bg-mist" aria-label={`View ${part.partNumber} details`}>
        <img src={part.image} alt={categoryName(part.categoryId)} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" loading="lazy" />
        <span className="absolute top-3 left-3 rounded bg-paper/95 px-2 py-0.5 text-xs font-semibold text-ink">
          {categoryName(part.categoryId)}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-steel">PART NO.</p>
        <button onClick={onOpen} className="text-left font-mono text-xl font-bold text-ink hover:text-brand-dark">
          {part.partNumber}
        </button>

        <p className="mt-3 text-xs font-semibold text-steel">FITS</p>
        <ul className="mt-1 flex flex-wrap gap-1.5">
          {shown.map((c) => (
            <li key={c.brand + c.model} className="rounded bg-mist px-2 py-0.5 text-sm font-medium">
              {brandName(c.brand)} {c.model}
            </li>
          ))}
          {more > 0 && (
            <li>
              <button onClick={onOpen} className="rounded px-2 py-0.5 text-sm font-semibold text-cyan-dark hover:underline">
                +{more} more
              </button>
            </li>
          )}
        </ul>

        <p className="mt-3 text-sm leading-relaxed text-steel">{part.description}</p>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
          <a
            href={whatsappLink(`Hello Pathmasiri Enterprises, please quote part ${part.partNumber} (${categoryName(part.categoryId)}).`)}
            target="_blank"
            rel="noreferrer"
            className="flex h-10 items-center justify-center gap-1.5 rounded-md bg-brand text-sm font-semibold whitespace-nowrap text-ink transition-colors duration-150 hover:bg-brand-dark"
          >
            <MessageCircle className="h-4 w-4" /> Enquire
          </a>
          <button
            onClick={onToggleInquiry}
            aria-pressed={inInquiry}
            className={`flex h-10 items-center justify-center gap-1.5 rounded-md border text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
              inInquiry ? 'border-ink bg-ink text-paper' : 'border-line hover:border-ink'
            }`}
          >
            {inInquiry ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {inInquiry ? 'Added' : 'Add to list'}
          </button>
        </div>
      </div>
    </article>
  )
}
