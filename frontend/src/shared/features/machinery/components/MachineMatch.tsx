import React from 'react'
import { Check, MessageCircle, Plus } from 'lucide-react'

import { brandName } from '../../brands/data/brands'
import { categoryName } from '../../categories/data/categories'
import { whatsappLink } from '../../inquiries/services/inquiryService'
import type { Machine } from '../types'

interface Props {
  machines: Machine[]
  inquiry: string[]
  onAddAll: (pns: string[]) => void
  onOpenPart: (pn: string) => void
  onPickModel: (m: Machine) => void
  className?: string
}

/** The answer to "what fits my machine?" — every filter listed for the best-matching model. */
export function MachineMatch({ machines, inquiry, onAddAll, onOpenPart, onPickModel, className = '' }: Props) {
  const [m, ...others] = machines
  const rows = groupByCategory(m)
  const pns = m.filters.map((f) => f.partNumber)
  const allAdded = pns.every((pn) => inquiry.includes(pn))
  const title = `${brandName(m.brand)} ${m.model}`
  const message = `Hello Pathmasiri Enterprises, I'd like a quote for these filters for my ${title}${m.engine ? ` (engine ${m.engine})` : ''}:\n${rows
    .map((r) => `• ${r.name}: ${r.pns.join(', ')}`)
    .join('\n')}`

  return (
    <section className={`overflow-hidden rounded-xl border-2 border-ink bg-paper ${className}`} aria-label={`Filters for ${title}`}>
      <div className="flex flex-col gap-4 bg-ink px-6 py-5 text-paper sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-cyan">Machine match</p>
          <h2 className="font-display text-3xl font-bold">{title}</h2>
          <p className="text-sm text-paper/70">
            {m.engine ? `Engine ${m.engine} · ` : ''}
            {pns.length} filter part numbers listed
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noreferrer"
            className="flex h-11 items-center justify-center gap-2 rounded-md bg-brand px-4 font-semibold whitespace-nowrap text-ink transition-colors duration-150 hover:bg-brand-dark"
          >
            <MessageCircle className="h-4 w-4" /> Quote this service kit
          </a>
          <button
            onClick={() => onAddAll(pns)}
            disabled={allAdded}
            className="flex h-11 items-center justify-center gap-2 rounded-md border border-paper/30 px-4 font-semibold whitespace-nowrap transition-colors duration-150 hover:border-paper disabled:opacity-60"
          >
            {allAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {allAdded ? 'All in inquiry' : 'Add all to inquiry'}
          </button>
        </div>
      </div>

      <dl className="grid sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((r) => (
          <div key={r.id} className="border-b border-line px-6 py-4 sm:border-r">
            <dt className="text-sm text-steel">{r.name}</dt>
            <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
              {r.pns.map((pn) => (
                <button
                  key={pn}
                  onClick={() => onOpenPart(pn)}
                  className="font-mono text-[15px] font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brand-dark"
                >
                  {pn}
                </button>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      {(others.length > 0 || m.note || m.sourceModel) && (
        <div className="space-y-3 px-6 py-4">
          {others.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-steel">Also matches:</span>
              {others.slice(0, 10).map((o) => (
                <button
                  key={o.id}
                  onClick={() => onPickModel(o)}
                  className="rounded-full border border-line px-3 py-1 font-semibold transition-colors duration-150 hover:border-ink"
                >
                  {brandName(o.brand)} {o.model}
                </button>
              ))}
            </div>
          )}
          {m.sourceModel && <p className="text-sm text-steel">Listed in the supplier sheet as “{m.sourceModel}”.</p>}
        </div>
      )}
    </section>
  )
}

function groupByCategory(m: Machine) {
  const out: { id: string; name: string; pns: string[] }[] = []
  for (const f of m.filters) {
    let row = out.find((r) => r.id === f.categoryId)
    if (!row) {
      row = { id: f.categoryId, name: categoryName(f.categoryId), pns: [] }
      out.push(row)
    }
    if (!row.pns.includes(f.partNumber)) row.pns.push(f.partNumber)
  }
  return out
}
