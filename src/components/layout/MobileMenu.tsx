import { useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { LinkButton } from '../ui/Button'
import { properties } from '../../data/properties'
import { site } from '../../config/site'

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const item = ({ isActive }: { isActive: boolean }) =>
    `block py-3 font-serif text-2xl transition-colors ${isActive ? 'text-gold' : 'text-white hover:text-gold'}`

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-emerald"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container-wide flex items-center justify-between py-4">
            <Logo />
            <button type="button" onClick={onClose} aria-label="Close menu" className="inline-flex h-11 w-11 items-center justify-center text-white">
              <X className="h-6 w-6" strokeWidth={1.4} />
            </button>
          </div>
          <nav aria-label="Mobile" className="container-wide flex-1 py-6">
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
              className="divide-y divide-white/10"
            >
              {[
                <NavLink key="h" to="/" end className={item} onClick={onClose}>Home</NavLink>,
                <div key="p" className="py-3">
                  <p className="eyebrow mb-2 text-champagne">Our Properties</p>
                  <ul>
                    {properties.map((p) => (
                      <li key={p.slug}>
                        <NavLink to={p.path} className={({ isActive }) => `${item({ isActive })} !py-2 pl-4 !text-xl`} onClick={onClose}>
                          {p.name}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>,
                <NavLink key="a" to="/about" className={item} onClick={onClose}>About</NavLink>,
                <NavLink key="g" to="/gallery" className={item} onClick={onClose}>Gallery</NavLink>,
                <NavLink key="c" to="/contact" className={item} onClick={onClose}>Contact</NavLink>,
              ].map((el, i) => (
                <motion.li key={i} variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}>
                  {el}
                </motion.li>
              ))}
            </motion.ul>
          </nav>
          <div className="container-wide pb-8">
            <LinkButton to="/contact" arrow className="w-full">Enquire Now</LinkButton>
            <p className="mt-5 text-center text-sm text-white/60">
              <a href={site.phoneHref} className="hover:text-gold">{site.phone}</a>
            </p>
            <Link to="/" onClick={onClose} className="sr-only">Home</Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
