import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { ReactNode, ButtonHTMLAttributes } from 'react'

type Variant = 'gold' | 'outline' | 'outline-dark' | 'text'

const base =
  'group inline-flex items-center justify-center gap-2.5 text-[0.78rem] font-medium tracking-[0.08em] transition-all duration-300 ease-[var(--ease-lux)] select-none min-h-11'
const variants: Record<Variant, string> = {
  gold: 'gold-gradient text-emerald px-7 py-3 rounded-[3px] shadow-[0_8px_24px_-12px_rgba(197,165,114,0.8)] hover:brightness-110 hover:-translate-y-0.5',
  outline: 'border border-white/60 text-white px-7 py-3 rounded-[3px] hover:bg-white hover:text-emerald',
  'outline-dark': 'border border-emerald/40 text-emerald px-7 py-3 rounded-[3px] hover:bg-emerald hover:text-white',
  text: 'text-champagne hover:text-gold px-0',
}

interface Common {
  variant?: Variant
  arrow?: boolean
  className?: string
  children: ReactNode
}

export function Button({ variant = 'gold', arrow, className = '', children, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${variants[variant]} disabled:opacity-60 disabled:pointer-events-none ${className}`} {...rest}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
    </button>
  )
}

export function LinkButton({ to, variant = 'gold', arrow, className = '', children, external }: Common & { to: string; external?: boolean }) {
  const cls = `${base} ${variants[variant]} ${className}`
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
    </>
  )
  if (external) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    )
  }
  return (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  )
}
