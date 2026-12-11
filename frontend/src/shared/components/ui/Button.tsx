import React from 'react'
import { twMerge } from 'tailwind-merge'

type Variant = 'primary' | 'dark' | 'outline' | 'outline-light' | 'cyan'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition-colors duration-150 disabled:opacity-60 disabled:pointer-events-none'

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-ink hover:bg-brand-dark',
  dark: 'bg-ink text-paper hover:bg-ink-3',
  outline: 'border border-line text-ink hover:border-ink',
  'outline-light': 'border border-paper/30 text-paper hover:border-paper',
  cyan: 'bg-cyan text-ink hover:bg-cyan-dark hover:text-paper',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-11 px-5',
  lg: 'h-12 px-6',
}

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', className = '') {
  return twMerge(base, variants[variant], sizes[size], className)
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }

export function Button({ variant, size, className, ...rest }: ButtonProps) {
  return <button className={buttonClass(variant, size, className)} {...rest} />
}

type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; size?: Size; external?: boolean }

export function ButtonLink({ variant, size, className, external, ...rest }: LinkProps) {
  return (
    <a
      className={buttonClass(variant, size, className)}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      {...rest}
    />
  )
}
