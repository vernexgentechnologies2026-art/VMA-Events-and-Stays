import { PageHero } from '../components/ui/PageHero'
import { useSeo } from '../hooks/useSeo'
import { site } from '../config/site'

const updated = '16 December 2026'

type Block = { heading: string; text: string[] }

const privacy: Block[] = [
  { heading: 'What we collect', text: ['When you fill in the enquiry form: your name, phone number, email address, the property, occasion, preferred date, number of guests and any notes you add. If you call or message us, we receive what you share with us.'] },
  { heading: 'How the enquiry form works', text: ['This website does not store your enquiry. When you press send, your details are placed into a WhatsApp message on your own device, and they reach us only if you send that message. WhatsApp handles it under its own privacy policy.'] },
  { heading: 'How we use it', text: ['To answer your enquiry, check availability, arrange visits and manage your booking, and to keep records the law requires. We do not sell your information.'] },
  { heading: 'Services that see technical data', text: ['The website is hosted by Cloudflare and loads fonts from Google and some images from Unsplash. These providers receive technical details such as your IP address and browser type in order to deliver the pages. We do not use advertising or analytics cookies.'] },
  { heading: 'How long we keep it', text: ['Only as long as needed to handle your enquiry or booking and to meet legal and accounting requirements.'] },
  { heading: 'Your choices', text: [`You can ask to see, correct or delete the information we hold about you, or withdraw your consent, by calling or messaging us on ${site.phone}. If we do not resolve a complaint, you may take it to the Data Protection Board of India.`] },
  { heading: 'Changes', text: ['If this policy changes, we will publish the new version on this page with a new date.'] },
]

const terms: Block[] = [
  { heading: 'About this website', text: [`This website describes the venues and stays offered by ${site.name}. By using it you accept these terms.`] },
  { heading: 'Enquiries are not bookings', text: ['Sending an enquiry does not reserve a date. A booking is confirmed only when our team confirms it to you and any agreed advance has been received.'] },
  { heading: 'Prices, payments and cancellations', text: ['Prices, advance amounts, deposits, cancellation and refund conditions, timings and house rules are shared with you before you book. Please read them before paying.'] },
  { heading: 'Information and photographs', text: ['We try to keep details accurate, but facilities, décor and furnishings can differ from what is shown. Photographs may include decorations arranged for a particular event, and some are illustrative. Please confirm anything important with us before booking.'] },
  { heading: 'Use of content', text: ['The text, logo and photographs of our properties may not be copied or reused without permission.'] },
  { heading: 'Liability', text: ['The website is provided as is. To the extent the law allows, we are not liable for loss arising from relying on its content or from it being unavailable. Nothing here limits your rights as a consumer.'] },
  { heading: 'Governing law', text: ['These terms are governed by the laws of India, and disputes are subject to the courts of Chennai, Tamil Nadu.'] },
  { heading: 'Contact', text: [`Questions about these terms: ${site.phone}.`] },
]

const pages = {
  privacy: { title: 'Privacy Policy', path: '/privacy', blocks: privacy },
  terms: { title: 'Terms & Conditions', path: '/terms', blocks: terms },
}

export default function Legal({ page }: { page: keyof typeof pages }) {
  const p = pages[page]
  useSeo(p.title, `${p.title} of ${site.name}.`, p.path)

  return (
    <>
      <PageHero eyebrow={site.name} title={p.title} text={`Last updated ${updated}`} />
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-wide max-w-3xl space-y-10">
          {p.blocks.map((b) => (
            <div key={b.heading}>
              <h2 className="text-2xl italic text-emerald">{b.heading}</h2>
              {b.text.map((t) => <p key={t} className="mt-3 text-charcoal/80">{t}</p>)}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
