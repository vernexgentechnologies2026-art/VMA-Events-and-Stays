import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { FacebookIcon, InstagramIcon, YoutubeIcon } from '../ui/Icons'
import { properties } from '../../data/properties'
import { site } from '../../config/site'

const quick = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

const h = 'mb-5 font-serif text-lg text-white'
const a = 'text-sm text-white/70 transition-colors hover:text-gold'

export function Footer() {
  return (
    <footer className="bg-emerald text-white">
      <div className="container-wide grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr_0.8fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-[16rem] text-sm text-white/70">{site.footerTagline}</p>
        </div>
        <nav aria-label="Quick links">
          <h2 className={h}>Quick Links</h2>
          <ul className="space-y-2.5">
            {quick.map((l) => (
              <li key={l.to}><Link to={l.to} className={a}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Properties">
          <h2 className={h}>Our Properties</h2>
          <ul className="space-y-2.5">
            {properties.map((p) => (
              <li key={p.slug}><Link to={p.path} className={a}>{p.name}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={h}>Get in Touch</h2>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" /><a href={site.phoneHref} className="hover:text-gold">{site.phone}</a></li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" /><a href={`mailto:${site.email}`} className="break-all hover:text-gold">{site.email}</a></li>
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" /><span>{site.location}</span></li>
          </ul>
        </div>
        <div>
          <h2 className={h}>Follow Us</h2>
          <ul className="flex gap-3">
            {[
              { l: 'Instagram', href: site.social.instagram, I: InstagramIcon },
              { l: 'Facebook', href: site.social.facebook, I: FacebookIcon },
              { l: 'YouTube', href: site.social.youtube, I: YoutubeIcon },
            ].map(({ l, href, I }) => (
              <li key={l}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={l} className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/80 transition-colors hover:border-gold hover:text-gold">
                  <I className="h-[1.1rem] w-[1.1rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/55 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All Rights Reserved.</p>
          <p>
            Designed &amp; developed by{' '}
            <a href="https://vernexgentech.in" target="_blank" rel="noopener" className="text-champagne hover:text-gold">Vernex Gen Technologies</a>
          </p>
          <p className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-gold">Privacy Policy</Link>
            <span aria-hidden="true" className="h-3 w-px bg-white/25" />
            <Link to="/terms" className="hover:text-gold">Terms &amp; Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
