import { useLocation } from 'react-router-dom'
import { WhatsAppIcon } from './Icons'
import { properties } from '../../data/properties'
import { whatsappLink, whatsappMessage } from '../../lib/whatsapp'

export function WhatsAppButton() {
  const { pathname } = useLocation()
  const prop = properties.find((p) => p.path === pathname)
  const href = whatsappLink(whatsappMessage(prop?.name))
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={prop ? `Chat on WhatsApp about ${prop.name}` : 'Chat on WhatsApp'}
      className="fixed bottom-5 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-110 sm:bottom-7 sm:right-7"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}
