import React from 'react'
import { ChevronDown } from 'lucide-react'

interface Props {
  label: string
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
  className?: string
}

/** Native select styled for the brand — keeps mobile pickers and accessibility for free. */
export function Select({ label, value, onChange, options, className = '' }: Props) {
  return (
    <label className={`relative block ${className}`}>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full appearance-none rounded-md border border-line bg-paper pr-9 pl-3 font-semibold text-ink outline-none focus:border-ink"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-steel" />
    </label>
  )
}
