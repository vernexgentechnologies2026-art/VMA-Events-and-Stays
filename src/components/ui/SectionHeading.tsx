import { Reveal } from './Reveal'

interface Props {
  eyebrow: string
  title: string
  align?: 'center' | 'left'
  tone?: 'dark' | 'light'
  as?: 'h1' | 'h2'
  className?: string
}

export function SectionHeading({ eyebrow, title, align = 'center', tone = 'dark', as: H = 'h2', className = '' }: Props) {
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'text-center' : ''} ${className}`}>
      <div className={`flex items-center gap-4 ${center ? 'justify-center' : ''}`}>
        {center && <span className="h-px w-10 bg-champagne/70" aria-hidden="true" />}
        <p className={`eyebrow ${tone === 'dark' ? 'text-forest' : 'text-champagne'}`}>{eyebrow}</p>
        {center && <span className="h-px w-10 bg-champagne/70" aria-hidden="true" />}
        {!center && <span className="h-px w-10 bg-champagne/70" aria-hidden="true" />}
      </div>
      <H className={`mt-5 text-balance text-[2rem] italic leading-[1.1] sm:text-4xl md:text-[2.9rem] ${tone === 'dark' ? 'text-emerald' : 'text-white'}`}>
        {title}
      </H>
    </Reveal>
  )
}
