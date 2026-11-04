/**
 * Enquiry service abstraction.
 *
 * No backend is connected yet. When VITE_ENQUIRY_ENDPOINT is set (e.g. a Supabase edge
 * function, serverless email handler or booking API), enquiries are POSTed there as JSON.
 * Without it, `submitEnquiry` returns `{ status: 'unconfigured' }` and the UI must NOT
 * claim delivery — it offers WhatsApp / email hand-off instead.
 */
export interface EnquiryPayload {
  fullName: string
  phone: string
  email: string
  property: string
  occasion: string
  date: string
  guests?: number
  message?: string
}

export type EnquiryResult =
  | { status: 'sent' }
  | { status: 'unconfigured' }
  | { status: 'error'; message: string }

const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  if (!endpoint) {
    await new Promise((r) => setTimeout(r, 600))
    return { status: 'unconfigured' }
  }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) return { status: 'error', message: `The server responded with ${res.status}.` }
    return { status: 'sent' }
  } catch {
    return { status: 'error', message: 'Network error. Please check your connection and try again.' }
  }
}

export function enquiryToMessage(p: EnquiryPayload): string {
  return [
    `Hello VMA Events & Stays, I would like to enquire about ${p.property}.`,
    `Name: ${p.fullName}`,
    `Phone: ${p.phone}`,
    `Email: ${p.email}`,
    `Occasion: ${p.occasion}`,
    `Preferred date: ${p.date}`,
    p.guests ? `Guests: ${p.guests}` : '',
    p.message ? `Notes: ${p.message}` : '',
    'Please share availability and details.',
  ]
    .filter(Boolean)
    .join('\n')
}
