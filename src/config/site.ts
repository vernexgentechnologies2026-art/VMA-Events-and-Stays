/**
 * Central site configuration.
 * Every value marked PLACEHOLDER must be replaced with real client information.
 */
export const site = {
  name: 'VMA Events & Stays',
  shortName: 'VMA',
  tagline: 'Extraordinary Spaces. Unforgettable Moments.',
  footerTagline: 'Venues for Celebrations, Getaways and More.',
  description:
    'VMA Events & Stays — premium wedding hall, private farmhouse and ECR villa in Tamil Nadu for celebrations, getaways and meaningful moments.',
  url: 'https://www.example.com', // PLACEHOLDER canonical domain
  phone: '+91 72009 01232',
  phoneHref: 'tel:+917200901232',
  whatsappNumber: '917200901232', // digits only, with country code
  email: 'enquiry@vmaeventsandstays.in', // PLACEHOLDER
  location: 'Chennai, Tamil Nadu', // PLACEHOLDER
  social: {
    instagram: '#', // PLACEHOLDER
    facebook: '#', // PLACEHOLDER
    youtube: '#', // PLACEHOLDER
  },
  mapEmbedUrl: '', // PLACEHOLDER — Google Maps embed URL
} as const

export type Site = typeof site
