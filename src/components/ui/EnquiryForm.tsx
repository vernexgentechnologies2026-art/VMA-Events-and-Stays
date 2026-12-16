import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { Button, LinkButton } from './Button'
import { properties } from '../../data/properties'
import { site } from '../../config/site'
import { enquiryToMessage, hasEndpoint, submitEnquiry, type EnquiryPayload } from '../../services/enquiry'
import { whatsappLink } from '../../lib/whatsapp'

const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const schema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Please enter your phone number.')
    .refine((v) => /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')) || /^\+?\d{10,14}$/.test(v.replace(/[\s-]/g, '')), 'Please enter a valid phone number.'),
  email: z.string().trim().min(1, 'Please enter your email address.').email('Please enter a valid email address.'),
  property: z.string().min(1, 'Please choose a property.'),
  occasion: z.string().trim().min(2, 'Please tell us the occasion.'),
  date: z
    .string()
    .min(1, 'Please choose a preferred date.')
    .refine((v) => v >= today(), 'Preferred date cannot be in the past.'),
  guests: z
    .string()
    .optional()
    .refine((v) => !v || (/^\d+$/.test(v) && Number(v) > 0 && Number(v) <= 5000), 'Please enter a valid number of guests.'),
  message: z.string().max(1000, 'Please keep this under 1000 characters.').optional(),
})
type FormValues = z.infer<typeof schema>

const field = 'w-full border border-emerald/20 bg-white px-4 py-3 text-[0.95rem] text-charcoal placeholder:text-charcoal/40 transition-colors focus:border-champagne focus:outline-none focus:ring-2 focus:ring-champagne/30 aria-[invalid=true]:border-red-700/70'
const labelCls = 'mb-1.5 block text-[0.7rem] font-medium uppercase tracking-[0.16em] text-forest'

type State = { kind: 'idle' } | { kind: 'whatsapp'; url: string } | { kind: 'sent' } | { kind: 'error'; message: string }

export function EnquiryForm({ defaultProperty = '' }: { defaultProperty?: string }) {
  const [state, setState] = useState<State>({ kind: 'idle' })
  const {
    register, handleSubmit, reset, formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { property: defaultProperty } })

  const onSubmit = async (v: FormValues) => {
    const payload: EnquiryPayload = {
      fullName: v.fullName, phone: v.phone, email: v.email, property: v.property, occasion: v.occasion, date: v.date,
      guests: v.guests ? Number(v.guests) : undefined, message: v.message || undefined,
    }
    // No backend: hand the enquiry to WhatsApp straight from the click, so the browser does not block it.
    if (!hasEndpoint) {
      const url = whatsappLink(enquiryToMessage(payload))
      const tab = window.open(url, '_blank')
      if (tab) tab.opener = null
      else window.location.assign(url)
      setState({ kind: 'whatsapp', url })
      return
    }
    const res = await submitEnquiry(payload)
    if (res.status === 'sent') {
      setState({ kind: 'sent' })
      reset()
    } else setState({ kind: 'error', message: res.message })
  }

  if (state.kind === 'sent') {
    return (
      <div role="status" className="border border-champagne/50 bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-forest" strokeWidth={1.2} />
        <h3 className="mt-4 text-2xl text-emerald">Thank you</h3>
        <p className="mt-2 text-charcoal/75">Your enquiry has been sent. Our team will be in touch shortly.</p>
        <Button variant="outline-dark" className="mt-6" onClick={() => setState({ kind: 'idle' })}>Send another enquiry</Button>
      </div>
    )
  }

  if (state.kind === 'whatsapp') {
    return (
      <div role="status" className="border border-champagne/50 bg-white p-8">
        <h3 className="text-2xl text-emerald">One last step: press send in WhatsApp</h3>
        <p className="mt-3 text-charcoal/75">
          We have filled in your message. Your enquiry reaches us only after you send it in WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton to={state.url} external>Open WhatsApp again</LinkButton>
        </div>
        <p className="mt-4 text-sm text-charcoal/70">
          No WhatsApp? Call us on <a href={site.phoneHref} className="text-forest underline underline-offset-4">{site.phone}</a>.
        </p>
        <button type="button" onClick={() => setState({ kind: 'idle' })} className="mt-5 text-sm text-forest underline underline-offset-4">
          Edit my details
        </button>
      </div>
    )
  }

  const err = (k: keyof FormValues) =>
    errors[k] ? <p id={`${k}-err`} role="alert" className="mt-1.5 text-xs text-red-800">{errors[k]?.message as string}</p> : null
  const aria = (k: keyof FormValues) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5" aria-label="Enquiry form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelCls}>Full Name *</label>
          <input id="fullName" autoComplete="name" className={field} {...aria('fullName')} {...register('fullName')} />
          {err('fullName')}
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>Phone Number *</label>
          <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" className={field} {...aria('phone')} {...register('phone')} />
          {err('phone')}
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>Email Address *</label>
          <input id="email" type="email" autoComplete="email" className={field} {...aria('email')} {...register('email')} />
          {err('email')}
        </div>
        <div>
          <label htmlFor="property" className={labelCls}>Property *</label>
          <select id="property" className={field} {...aria('property')} {...register('property')}>
            <option value="">Select a property</option>
            {properties.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
          </select>
          {err('property')}
        </div>
        <div>
          <label htmlFor="occasion" className={labelCls}>Event / Occasion *</label>
          <input id="occasion" placeholder="Wedding, birthday, weekend stay…" className={field} {...aria('occasion')} {...register('occasion')} />
          {err('occasion')}
        </div>
        <div>
          <label htmlFor="date" className={labelCls}>Preferred Date *</label>
          <input id="date" type="date" min={today()} className={field} {...aria('date')} {...register('date')} />
          {err('date')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="guests" className={labelCls}>Number of Guests</label>
          <input id="guests" inputMode="numeric" placeholder="Approximate number" className={field} {...aria('guests')} {...register('guests')} />
          {err('guests')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelCls}>Additional Requirements</label>
          <textarea id="message" rows={4} className={field} {...aria('message')} {...register('message')} />
          {err('message')}
        </div>
      </div>
      {state.kind === 'error' && <p role="alert" className="text-sm text-red-800">{state.message}</p>}
      <Button type="submit" disabled={isSubmitting} arrow={!isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…</> : hasEndpoint ? 'Send Enquiry' : 'Send on WhatsApp'}
      </Button>
      <p className="text-xs text-charcoal/60">
        By sending, you agree to our <Link to="/privacy" className="underline underline-offset-4 hover:text-forest">Privacy Policy</Link>.
      </p>
    </form>
  )
}
