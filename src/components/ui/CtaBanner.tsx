import { SmartImage } from './SmartImage'
import { LinkButton } from './Button'
import { Reveal } from './Reveal'
import { whatsappLink, whatsappMessage } from '../../lib/whatsapp'
import type { PhotoKey } from '../../config/images'

interface Props {
  title?: string
  text?: string
  image?: PhotoKey
  property?: string // name, used for contact preselection & WhatsApp
  propertySlug?: string
  primaryLabel?: string
}

export function CtaBanner({
  title = 'Your Perfect Venue Awaits',
  text = 'Whether you’re planning a celebration or a relaxing getaway, we would love to help.',
  image = 'weddingPalms',
  property,
  propertySlug,
  primaryLabel = 'Enquire Now',
}: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-emerald py-20 md:py-28">
      <SmartImage name={image} alt="" w={1920} sizes="100vw" className="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-emerald/75" />
      <Reveal className="container-wide text-center">
        <h2 className="text-balance text-3xl text-white sm:text-4xl md:text-5xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-lg text-white/85">{text}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <LinkButton to={propertySlug ? `/contact?property=${propertySlug}` : '/contact'} arrow>{primaryLabel}</LinkButton>
          {property ? (
            <LinkButton to={whatsappLink(whatsappMessage(property))} external variant="outline">Chat on WhatsApp</LinkButton>
          ) : (
            <LinkButton to="/contact" variant="outline">Contact Us</LinkButton>
          )}
        </div>
      </Reveal>
    </section>
  )
}
