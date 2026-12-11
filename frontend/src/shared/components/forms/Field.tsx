import React from 'react'

export const inputClass =
  'h-12 w-full rounded-md border border-line bg-paper px-3 text-base text-ink outline-none transition-colors duration-150 placeholder:text-steel focus:border-ink aria-[invalid=true]:border-brand-dark'

interface Props {
  label: string
  required?: boolean
  error?: string
  className?: string
  children: React.ReactNode
}

export function Field({ label, required, error, className = '', children }: Props) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-semibold">
        {label}
        {required && <span className="text-brand-dark"> *</span>}
      </span>
      {children}
      {error && (
        <span role="alert" className="mt-1 block text-sm font-medium text-brand-dark">
          {error}
        </span>
      )}
    </label>
  )
}
