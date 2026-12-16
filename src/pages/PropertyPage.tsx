import { Link, Navigate, useParams } from 'react-router-dom'
import { ChevronDown, MapPin } from 'lucide-react'
import { getProperty, properties, type Property } from '../data/properties'
import { useSeo } from '../hooks/useSeo'
import { PageHero } from '../components/ui/PageHero'
import { LinkButton } from '../components/ui/Button'
import { SmartImage } from '../components/ui/SmartImage'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal } from '../components/ui/Reveal'
import { Icon } from '../components/ui/Icons'
import { Gallery } from '../components/ui/Gallery'
import { CtaBanner } from '../components/ui/CtaBanner'
import { site } from '../config/site'
import { whatsappLink, whatsappMessage } from '../lib/whatsapp'

function Eyebrow({ children, tone = 'dark' }: { children: string; tone?: 'dark' | 'light' }) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${tone === 'dark' ? 'text-forest' : 'text-champagne'}`}>
      {children}
      <span className="h-px w-10 bg-champagne" aria-hidden="true" />
    </p>
  )
}

function Page({ p }: { p: Property }) {
  useSeo(p.name, `${p.name} — ${p.heroText}`, p.path)
  const flip = p.slug === 'farmhouse'
  const others = properties.filter((o) => o.slug !== p.slug)

  return (
    <>
      <PageHero
        image={p.hero}
        alt={`${p.name} — ${p.tagline}`}
        eyebrow={p.tagline}
        title={p.name}
        text={p.heroText}
        tall
        actions={
          <>
            <LinkButton to={`/contact?property=${p.slug}`} arrow>Enquire Now</LinkButton>
            <LinkButton to="#gallery" variant="outline">Explore Gallery</LinkButton>
          </>
        }
      />

      {/* Introduction */}
      <section className="bg-ivory py-20 md:py-28">
        <div className={`container-wide grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
          <Reveal>
            <Eyebrow>Introduction</Eyebrow>
            <h2 className="mt-5 text-balance text-3xl italic text-emerald md:text-[2.8rem]">{p.intro.title}</h2>
            <div className="mt-6 space-y-4 text-charcoal/80">
              {p.intro.body.map((t) => <p key={t}>{t}</p>)}
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-forest">
              <MapPin className="h-4 w-4 text-champagne" aria-hidden="true" /> {p.location.area}
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <SmartImage name={p.intro.image} alt={`${p.name} — ${p.intro.title}`} w={1100} className="aspect-[5/4] rounded-[6px_36px_6px_36px]" />
          </Reveal>
        </div>
      </section>

      {/* Key details — configurable placeholders */}
      <section className="bg-emerald py-14 text-white md:py-16" aria-labelledby="details-h">
        <div className="container-wide">
          <h2 id="details-h" className="eyebrow mb-8 text-center text-champagne">At a Glance</h2>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
            {p.details.map((d) => (
              <Reveal key={d.label} className="text-center">
                <Icon name={d.icon} className="mx-auto h-7 w-7 text-champagne" strokeWidth={1} />
                <dt className="mt-3 text-[0.7rem] uppercase tracking-[0.2em] text-white/60">{d.label}</dt>
                <dd className="mt-1 font-serif text-lg text-white">{d.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Editorial sections */}
      {p.sections.map((s, i) => (
        <section key={s.title} className={`py-16 md:py-24 ${i % 2 === 0 ? 'bg-cream/60' : 'bg-ivory'}`}>
          <div className={`container-wide grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16 ${i % 2 === 0 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
            <Reveal delay={0.1}>
              <Eyebrow>{s.eyebrow}</Eyebrow>
              <h2 className="mt-5 text-balance text-3xl italic text-emerald md:text-4xl">{s.title}</h2>
              <p className="mt-5 max-w-lg text-charcoal/80">{s.body}</p>
            </Reveal>
            <Reveal>
              <SmartImage name={s.image} alt={s.title} w={1100} className="aspect-[16/11]" imgClassName="transition-transform duration-[1200ms] hover:scale-105" />
            </Reveal>
          </div>
        </section>
      ))}

      {/* Occasions */}
      <section className="bg-ivory py-20 md:py-24">
        <div className="container-wide">
          <SectionHeading eyebrow="Occasions" title={p.occasionsTitle} />
          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
            {p.occasions.map((o, i) => (
              <Reveal key={o} as="li" delay={i * 0.05} className="border border-champagne/60 px-6 py-3 font-serif text-lg italic text-forest">
                {o}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-forest py-20 text-white md:py-24">
        <div className="container-wide">
          <SectionHeading eyebrow="Amenities" title="Features & Facilities" tone="light" />
          <ul className="mt-12 grid grid-cols-2 gap-px bg-white/10 md:grid-cols-3">
            {p.amenities.map((a) => (
              <li key={a.label} className="flex flex-col items-center gap-3 bg-forest px-4 py-9 text-center">
                <Icon name={a.icon} className="h-8 w-8 text-champagne" strokeWidth={1} />
                <span className="font-serif text-lg">{a.label}</span>
                {!a.confirmed && <span className="text-[0.68rem] uppercase tracking-[0.18em] text-white/50">Details to be confirmed</span>}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-xs text-white/50">
            Amenities are indicative. Final inclusions will be confirmed by our team at the time of enquiry.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="scroll-mt-20 bg-ivory py-20 md:py-28">
        <div className="container-wide">
          <SectionHeading eyebrow="Gallery" title={`Inside ${p.name}`} />
          <div className="mt-12">
            <Gallery images={p.gallery.map((key) => ({ key, alt: `${p.name} photograph`, aspect: 'landscape' }))} />
          </div>
          {p.gallery.some((k) => !k.startsWith('real')) && (
            <p className="mt-6 text-center text-xs text-charcoal/50">Placeholder photography — to be replaced with property photographs.</p>
          )}
        </div>
      </section>

      {/* Policies / guest information */}
      {(p.policies || p.guestInfo) && (
        <section className="bg-cream/60 py-16 md:py-20">
          <div className="container-wide max-w-3xl">
            <SectionHeading eyebrow="Good to Know" title={p.policies ? 'Rules & Policies' : 'Guest Information'} />
            <ul className="mt-8 space-y-3">
              {(p.policies ?? p.guestInfo)!.map((t) => (
                <li key={t} className="flex gap-3 border-b border-emerald/10 pb-3 text-charcoal/80">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-champagne" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Location + FAQs */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-wide grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Eyebrow>Location</Eyebrow>
            <h2 className="mt-5 text-3xl italic text-emerald md:text-4xl">Find {p.shortName}</h2>
            <p className="mt-4 flex items-center gap-2 text-forest"><MapPin className="h-4 w-4 text-champagne" aria-hidden="true" />{p.location.area}</p>
            <p className="mt-3 max-w-md text-charcoal/75">{p.location.text}</p>
            <div className="mt-6 flex aspect-[16/9] items-center justify-center border border-dashed border-champagne/70 bg-cream/50 text-sm text-charcoal/50">
              Google Maps embed placeholder
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>FAQs</Eyebrow>
            <h2 className="mt-5 text-3xl italic text-emerald md:text-4xl">Common Questions</h2>
            <div className="mt-6 divide-y divide-emerald/15 border-y border-emerald/15">
              {p.faqs.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg text-emerald [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown className="h-4 w-4 shrink-0 text-champagne transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 text-sm text-charcoal/75">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Enquiry CTA */}
      <CtaBanner
        title={p.cta.title}
        text={p.cta.text}
        image={p.gallery[p.gallery.length - 1]}
        property={p.name}
        propertySlug={p.slug}
        primaryLabel="Check Availability"
      />

      {/* Other properties */}
      <section className="bg-ivory py-14">
        <div className="container-wide flex flex-wrap items-center justify-between gap-4 text-sm">
          <span className="eyebrow text-forest">Also from {site.name}</span>
          <div className="flex flex-wrap gap-6">
            {others.map((o) => (
              <Link key={o.slug} to={o.path} className="font-serif text-lg italic text-emerald underline-offset-4 hover:text-champagne hover:underline">{o.name}</Link>
            ))}
          </div>
          <a href={whatsappLink(whatsappMessage(p.name))} target="_blank" rel="noopener noreferrer" className="text-forest underline underline-offset-4 hover:text-champagne">Ask on WhatsApp</a>
        </div>
      </section>
    </>
  )
}

/** Route-driven wrapper so a single template serves all three properties. */
export default function PropertyPage({ slug }: { slug?: string }) {
  const params = useParams()
  const p = getProperty(slug ?? params.slug ?? '')
  if (!p) return <Navigate to="/404" replace />
  return <Page p={p} />
}
