import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { site } from '../config/site'
import { properties } from '../data/properties'
import { PageHero } from '../components/ui/PageHero'
import { SmartImage } from '../components/ui/SmartImage'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal } from '../components/ui/Reveal'
import { Icon } from '../components/ui/Icons'
import { CtaBanner } from '../components/ui/CtaBanner'

const values = [
  { icon: 'sparkles', title: 'Thoughtful Detail', text: 'We care about the small things — because guests remember them.' },
  { icon: 'leaf', title: 'Natural Beauty', text: 'Greenery, light and open space are central to every property.' },
  { icon: 'bell', title: 'Warm Hospitality', text: 'Service that feels personal, attentive and unhurried.' },
  { icon: 'home', title: 'Privacy & Comfort', text: 'Spaces where families and friends can truly relax together.' },
]

export default function About() {
  useSeo('About', `Discover the story behind ${site.name} — premium venues and private stays in Tamil Nadu.`, '/about')
  return (
    <>
      <PageHero
        image="weddingPalms"
        alt="A couple walking beneath palm trees at a garden celebration"
        eyebrow={`About ${site.name}`}
        title={<>More Than Venues.<br />Experiences Worth Remembering.</>}
        position="center 30%"
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-wide grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-forest">Our Story<span className="h-px w-10 bg-champagne" aria-hidden="true" /></p>
            <h2 className="mt-5 text-balance text-3xl italic text-emerald md:text-5xl">A Space for Every Special Moment</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-charcoal/80 md:text-lg">
            <p>
              {site.name} was created around a simple belief: every celebration deserves an extraordinary setting, and every getaway should feel
              effortless. What began with a single idea has grown into three distinct destinations in Tamil Nadu.
            </p>
            <p>
              From a grand hall for weddings and receptions, to a private farmhouse with a pool and lush greenery, to a contemporary villa on
              East Coast Road — each property is curated to offer the perfect backdrop for life’s most memorable moments.
            </p>
            <p className="text-sm text-charcoal/50">Brand story to be refined with the client’s own history and milestones.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream/60 py-20 md:py-28">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SmartImage name="weddingGazebo" alt="Wedding pavilion framed by greenery" w={1100} className="aspect-[4/5] rounded-[40px_6px_40px_6px]" />
          </Reveal>
          <Reveal delay={0.12}>
            <p className="eyebrow flex items-center gap-4 text-forest">Hospitality Philosophy<span className="h-px w-10 bg-champagne" aria-hidden="true" /></p>
            <h2 className="mt-5 text-balance text-3xl italic text-emerald md:text-4xl">Hospitality, Done Quietly Well</h2>
            <p className="mt-5 max-w-lg text-charcoal/80">
              We believe luxury is not about excess — it is about space, light, comfort and care. We design every experience so you can be fully
              present with the people who matter, while we take care of the rest.
            </p>
            <blockquote className="mt-8 border-l-2 border-champagne pl-5 font-serif text-xl italic text-forest">
              {site.tagline}
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-wide">
          <SectionHeading eyebrow="Our Destinations" title="Three Distinct Experiences" />
          <div className="mt-14 space-y-16 md:space-y-24">
            {properties.map((p, i) => (
              <Reveal key={p.slug} className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                <SmartImage name={p.cardImage} alt={p.name} w={1100} className="aspect-[16/11]" imgClassName="transition-transform duration-[1200ms] hover:scale-105" />
                <div>
                  <p className="eyebrow text-champagne">0{i + 1}</p>
                  <h3 className="mt-2 text-3xl text-emerald">{p.name}</h3>
                  <p className="mt-3 max-w-md text-charcoal/75">{p.card}</p>
                  <Link to={p.path} className="group mt-5 inline-flex items-center gap-2 text-sm font-medium tracking-wide text-forest hover:text-champagne">
                    Explore {p.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald py-20 text-white md:py-28">
        <div className="container-wide">
          <SectionHeading eyebrow="Why Choose Us" title="What We Stand For" tone="light" />
          <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} as="li" delay={i * 0.08} className="text-center">
                <Icon name={v.icon} className="mx-auto h-10 w-10 text-champagne" strokeWidth={1} />
                <h3 className="mt-5 text-xl">{v.title}</h3>
                <p className="mx-auto mt-2 max-w-[15rem] text-sm text-white/70">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner title="Let’s Begin Your Story" text="Tell us about your celebration or getaway and we will help you find the perfect space." image="farmGarden" />
    </>
  )
}
