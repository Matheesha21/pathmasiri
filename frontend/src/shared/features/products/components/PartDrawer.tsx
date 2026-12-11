import React from 'react'
import { motion } from 'framer-motion'
import { Check, MessageCircle, Plus, X } from 'lucide-react'

import { brandName } from '../../brands/data/brands'
import { categoryName } from '../../categories/data/categories'
import { whatsappLink } from '../../inquiries/services/inquiryService'
import type { Part } from '../types'

interface Props {
  part: Part
  inInquiry: boolean
  onToggleInquiry: () => void
  onClose: () => void
}

const EASE = [0.23, 1, 0.32, 1] as const

export function PartDrawer({ part, inInquiry, onToggleInquiry, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={`Part ${part.partNumber}`}>
      <motion.button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-ink/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />
      <motion.aside
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 40, opacity: 0 }}
        transition={{ duration: 0.25, ease: EASE }}
        className="relative flex h-full w-full max-w-lg flex-col overflow-y-auto bg-paper"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <p className="font-semibold text-steel">{categoryName(part.categoryId)}</p>
          <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-mist" aria-label="Close details">
            <X className="h-5 w-5" />
          </button>
        </div>

        <img src={part.image} alt={categoryName(part.categoryId)} className="aspect-[16/10] w-full object-cover" />

        <div className="flex-1 px-6 py-6">
          <p className="text-xs font-semibold text-steel">PART NUMBER</p>
          <h2 className="font-mono text-3xl font-bold">{part.partNumber}</h2>
          <p className="mt-3 leading-relaxed text-steel">{part.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-lg bg-mist p-4 text-sm">
            <div>
              <dt className="text-steel">Availability</dt>
              <dd className="font-semibold">On request</dd>
            </div>
            <div>
              <dt className="text-steel">Cross-reference</dt>
              <dd className="font-semibold">{part.source}</dd>
            </div>
          </dl>

          <h3 className="mt-8 font-display text-xl font-bold">Compatible machines ({part.compatibility.length})</h3>
          <table className="mt-3 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-steel">
                <th className="py-2 font-semibold">Brand</th>
                <th className="py-2 font-semibold">Model</th>
                <th className="py-2 font-semibold">Engine</th>
              </tr>
            </thead>
            <tbody>
              {part.compatibility.map((c) => (
                <tr key={c.brand + c.model} className="border-b border-line">
                  <td className="py-2.5 font-semibold">{brandName(c.brand)}</td>
                  <td className="py-2.5">{c.model}</td>
                  <td className="py-2.5 text-steel">{c.engine ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-xs text-steel">Image is representative. Confirm fitment with your machine serial number.</p>
        </div>

        <div className="sticky bottom-0 grid grid-cols-2 gap-2 border-t border-line bg-paper p-4">
          <a
            href={whatsappLink(`Hello Pathmasiri Enterprises, please quote part ${part.partNumber} (${categoryName(part.categoryId)}).`)}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-md bg-brand font-semibold whitespace-nowrap text-ink transition-colors duration-150 hover:bg-brand-dark"
          >
            <MessageCircle className="h-5 w-5" /> WhatsApp
          </a>
          <button
            onClick={onToggleInquiry}
            className={`flex h-12 items-center justify-center gap-2 rounded-md border font-semibold whitespace-nowrap transition-colors duration-150 ${
              inInquiry ? 'border-ink bg-ink text-paper' : 'border-line hover:border-ink'
            }`}
          >
            {inInquiry ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
            {inInquiry ? 'In inquiry list' : 'Add to inquiry'}
          </button>
        </div>
      </motion.aside>
    </div>
  )
}
