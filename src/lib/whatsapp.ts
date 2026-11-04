import { site } from '../config/site'

export function whatsappMessage(topic?: string): string {
  const about = topic ? `enquiring about ${topic}` : 'making an enquiry'
  return `Hello ${site.name}, I am interested in ${about}. Please share availability and details.`
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}
