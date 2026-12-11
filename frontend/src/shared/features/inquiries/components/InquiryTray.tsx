import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'

interface Props {
  items: string[]
  onRemove: (pn: string) => void
  onSend: () => void
}

export function InquiryTray({ items, onRemove, onSend }: Props) {
  return (
    <motion.div
      initial={{ y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 16, opacity: 0 }}
      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
      className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-3xl items-center gap-3 rounded-xl bg-ink p-3 pl-5 text-paper shadow-2xl"
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">
          {items.length} part{items.length === 1 ? '' : 's'} in your inquiry
        </p>
        <ul className="mt-1 hidden gap-1.5 overflow-hidden sm:flex">
          {items.slice(0, 5).map((pn) => (
            <li key={pn} className="flex shrink-0 items-center gap-1 rounded bg-ink-3 py-0.5 pr-1 pl-2 font-mono text-xs">
              {pn}
              <button onClick={() => onRemove(pn)} aria-label={`Remove ${pn}`} className="text-paper/60 hover:text-paper">
                <X className="h-3 w-3" />
              </button>
            </li>
          ))}
          {items.length > 5 && <li className="text-xs text-paper/60">+{items.length - 5}</li>}
        </ul>
      </div>
      <button
        onClick={onSend}
        className="flex h-11 shrink-0 items-center gap-2 rounded-md bg-brand px-4 font-semibold whitespace-nowrap text-ink transition-colors duration-150 hover:bg-brand-dark"
      >
        Send inquiry <ArrowRight className="h-4 w-4" />
      </button>
    </motion.div>
  )
}
