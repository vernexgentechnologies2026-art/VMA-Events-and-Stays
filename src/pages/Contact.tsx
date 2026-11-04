import { useSearchParams } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { site } from '../config/site'
import { getProperty } from '../data/properties'
import { PageHero } from '../components/ui/PageHero'
import { EnquiryForm } from '../components/ui/EnquiryForm'
import { Reveal } from '../components/ui/Reveal'
import { WhatsAppIcon } from '../components/ui/Icons'
import { whatsappLink, whatsappMessage } from '../lib/whatsapp'

export default function Contact() {
  useSeo('Contact', `Enquire with ${site.name} about the hall, farmhouse or ECR villa. We would love to help plan your occasion.`, '/contact')
  const [params] = useSearchParams()
  const preselected = getProperty(params.get('property') ?? '')?.name ?? ''

  const row = 'flex items-start gap-4'
  const ico = 'mt-1 h-5 w-5 shrink-0 text-champagne'

  return (
    <>
      <PageHero
        image="farmGarden"
        alt="Landscaped garden path with flowering shrubs"
        eyebrow="Contact"
        title="Let’s Create Something Memorable"
        text="Tell us about your occasion and we will get back with availability and details."
      />
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-wide grid gap-14 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
          <Reveal>
            <h2 className="text-3xl italic text-emerald md:text-4xl">Get in Touch</h2>
            <ul className="mt-8 space-y-6 text-charcoal/80">
              <li className={row}><Phone className={ico} aria-hidden="true" /><div><p className="eyebrow mb-1 text-forest">Phone</p><a href={site.phoneHref} className="hover:text-champagne">{site.phone}</a></div></li>
              <li className={row}><Mail className={ico} aria-hidden="true" /><div><p className="eyebrow mb-1 text-forest">Email</p><a href={`mailto:${site.email}`} className="break-all hover:text-champagne">{site.email}</a></div></li>
              <li className={row}>
                <WhatsAppIcon className={ico} />
                <div><p className="eyebrow mb-1 text-forest">WhatsApp</p>
                  <a href={whatsappLink(whatsappMessage())} target="_blank" rel="noopener noreferrer" className="hover:text-champagne">Chat with us</a></div>
              </li>
              <li className={row}><MapPin className={ico} aria-hidden="true" /><div><p className="eyebrow mb-1 text-forest">Location</p>{site.location}</div></li>
            </ul>
            <div className="mt-10 aspect-[4/3] overflow-hidden border border-champagne/40 bg-cream/50">
              {site.mapEmbedUrl ? (
                <iframe title="Map" src={site.mapEmbedUrl} loading="lazy" className="h-full w-full border-0" />
              ) : (
                <div className="flex h-full items-center justify-center p-6 text-center text-sm text-charcoal/50">Google Maps embed placeholder — set mapEmbedUrl in src/config/site.ts</div>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="border border-champagne/40 bg-white/60 p-6 sm:p-10">
              <h2 className="text-3xl italic text-emerald md:text-4xl">Send an Enquiry</h2>
              <p className="mb-8 mt-3 text-sm text-charcoal/70">Fields marked * are required.</p>
              <EnquiryForm key={preselected} defaultProperty={preselected} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
