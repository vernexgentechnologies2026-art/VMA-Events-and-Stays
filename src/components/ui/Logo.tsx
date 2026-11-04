import { Link } from 'react-router-dom'

/** Temporary SVG logo: lotus emblem + VMA lettering + EVENTS & STAYS. Replace with the client's artwork. */
export function Lotus({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M24 3c-4 4.5-4 11 0 17 4-6 4-12.500 0-17z" />
      <path d="M24 20C17 19 10.500 14.500 9 7.500c7.500.2 13 4.500 15 12.500z" />
      <path d="M24 20c7-1 13.500-5.500 15-12.500-7.500.2-13 4.500-15 12.500z" />
      <path d="M24 21c-6.500 1.500-13-.5-18-6 1 8 8.500 13 18 13s17-5 18-13c-5 5.500-11.500 7.500-18 6z" opacity=".85" />
    </svg>
  )
}

export function Logo({ tone = 'light', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  const text = tone === 'light' ? 'text-white' : 'text-emerald'
  return (
    <Link to="/" aria-label="VMA Events & Stays — home" className={`inline-flex flex-col items-center leading-none ${className}`}>
      <Lotus className="h-5 w-8 text-champagne md:h-6 md:w-9" />
      <span className={`font-serif text-[1.9rem] tracking-[0.08em] md:text-[2.15rem] ${text}`}>VMA</span>
      <span className="mt-0.5 text-[0.5rem] font-medium uppercase tracking-[0.34em] text-champagne md:text-[0.55rem]">Events &amp; Stays</span>
    </Link>
  )
}
