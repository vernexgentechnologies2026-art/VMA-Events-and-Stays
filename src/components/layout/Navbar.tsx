import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { LinkButton } from '../ui/Button'
import { MobileMenu } from './MobileMenu'
import { properties } from '../../data/properties'

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `relative py-2 text-[0.82rem] tracking-[0.04em] transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 ${
    isActive ? 'text-gold after:scale-x-100' : 'text-white/90 hover:text-gold after:scale-x-0 hover:after:scale-x-100'
  }`

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const loc = useLocation()
  const dropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    setOpen(false)
    setMenu(false)
  }, [loc.pathname])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const onProps = loc.pathname.startsWith('/properties')

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-[var(--ease-lux)] ${
          scrolled ? 'bg-emerald/92 py-2 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)] backdrop-blur-md' : 'bg-gradient-to-b from-black/55 to-transparent py-4 md:py-5'
        }`}
      >
        <div className="container-wide flex items-center justify-between">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            <NavLink to="/" end className={linkCls}>Home</NavLink>
            <div ref={dropRef} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className={`flex items-center gap-1 py-2 text-[0.82rem] tracking-[0.04em] transition-colors ${onProps ? 'text-gold' : 'text-white/90 hover:text-gold'}`}
              >
                Our Properties <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              <div
                className={`absolute left-1/2 top-full w-56 -translate-x-1/2 pt-3 transition-all duration-300 ${
                  open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
                }`}
              >
                <ul className="border border-champagne/30 bg-emerald/97 py-2 shadow-2xl backdrop-blur-md">
                  {properties.map((p) => (
                    <li key={p.slug}>
                      <NavLink
                        to={p.path}
                        className={({ isActive }) =>
                          `block px-5 py-2.5 text-[0.82rem] transition-colors hover:bg-white/5 hover:text-gold ${isActive ? 'text-gold' : 'text-white/90'}`
                        }
                      >
                        {p.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <NavLink to="/about" className={linkCls}>About</NavLink>
            <NavLink to="/gallery" className={linkCls}>Gallery</NavLink>
            <NavLink to="/contact" className={linkCls}>Contact</NavLink>
          </nav>
          <div className="flex items-center gap-3">
            <LinkButton to="/contact" arrow className="hidden !py-2.5 sm:inline-flex">Enquire Now</LinkButton>
            <button
              type="button"
              onClick={() => setMenu(true)}
              aria-label="Open menu"
              aria-expanded={menu}
              className="inline-flex h-11 w-11 items-center justify-center text-white lg:hidden"
            >
              <Menu className="h-6 w-6" strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menu} onClose={() => setMenu(false)} />
    </>
  )
}
