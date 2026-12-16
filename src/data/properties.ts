import type { PhotoKey } from '../config/images'

export type PropertySlug = 'hall' | 'farmhouse' | 'ecr-villa'

export interface Detail {
  label: string
  value: string // "To be confirmed" until client supplies data
  icon: string
}

export interface Section {
  eyebrow: string
  title: string
  body: string
  image: PhotoKey
}

export interface Property {
  slug: PropertySlug
  name: string
  shortName: string
  path: string
  card: string
  tagline: string
  heroTitle: string
  heroText: string
  hero: PhotoKey
  cardImage: PhotoKey
  intro: { title: string; body: string[]; image: PhotoKey }
  sections: Section[]
  occasionsTitle: string
  occasions: string[]
  details: Detail[] // configurable placeholders
  amenities: { label: string; icon: string; confirmed: boolean }[]
  gallery: PhotoKey[]
  policies?: string[]
  guestInfo?: string[]
  location: { area: string; text: string }
  faqs: { q: string; a: string }[]
  cta: { label: string; title: string; text: string }
  whatsappTopic: string
}

export const TBC = 'To be confirmed'

export const properties: Property[] = [
  {
    slug: 'hall',
    name: 'VMA Hall',
    shortName: 'Hall',
    path: '/properties/hall',
    card: 'A magnificent setting for weddings, receptions, and celebrations.',
    tagline: 'Grand Indian celebrations',
    heroTitle: 'Where Grand Celebrations Come to Life',
    heroText: 'A magnificent hall for weddings, receptions and the milestones your family will talk about for years.',
    hero: 'realHallStage',
    cardImage: 'realHallEntrance',
    intro: {
      title: 'A Hall Made for Grand Occasions',
      body: [
        'VMA Hall is designed around the way Indian families celebrate — generously, together, and with attention to every ritual and detail.',
        'From the first rangoli to the last farewell, the space gives your decorators, caterers and guests the room to make the day entirely your own.',
      ],
      image: 'realHallEntrance',
    },
    sections: [
      {
        eyebrow: 'Hall Overview',
        title: 'Light, Space and Splendour',
        body: 'A grand banquet space with warm lighting, chandelier-style detailing and a stage area that frames your ceremony. Final layout, capacity and floor-plan details will be shared by our team on enquiry.',
        image: 'realHallSeating',
      },
      {
        eyebrow: 'Dining',
        title: 'A Dedicated Dining Space',
        body: 'A separate dining area with long tables keeps meals comfortable while the ceremony carries on. Seating capacity will be shared on enquiry.',
        image: 'realHallDining',
      },
    ],
    occasionsTitle: 'Events We Host',
    occasions: ['Weddings', 'Receptions', 'Engagements', 'Birthdays', 'Baby Showers', 'Corporate Events', 'Family Functions'],
    details: [
      { label: 'Capacity', value: TBC, icon: 'users' },
      { label: 'Hall Dimensions', value: TBC, icon: 'ruler' },
      { label: 'Parking', value: TBC, icon: 'car' },
      { label: 'Catering', value: TBC, icon: 'utensils' },
      { label: 'Air Conditioning', value: TBC, icon: 'snowflake' },
      { label: 'Bridal Rooms', value: TBC, icon: 'door' },
      { label: 'Dining Facilities', value: 'Dining hall', icon: 'utensils' },
    ],
    amenities: [
      { label: 'Stage & décor area', icon: 'sparkles', confirmed: false },
      { label: 'Banquet seating', icon: 'users', confirmed: false },
      { label: 'Dining hall', icon: 'utensils', confirmed: true },
      { label: 'Lift access', icon: 'lift', confirmed: true },
      { label: 'Parking', icon: 'car', confirmed: false },
      { label: 'Bridal rooms', icon: 'door', confirmed: false },
      { label: 'Air conditioning', icon: 'snowflake', confirmed: false },
    ],
    gallery: ['realHallFront', 'realHallEntrance', 'realHallStage', 'realHallSeating', 'realHallDining', 'realHallChandelier', 'realHallKolam', 'realHallOfferings', 'realHallLift'],
    location: {
      area: 'Tamil Nadu',
      text: 'Exact address, landmarks and directions will be added here. Please contact us for the precise location.',
    },
    faqs: [
      { q: 'What is the seating capacity?', a: 'Capacity details will be confirmed by our team. Please send an enquiry with your expected guest count.' },
      { q: 'Is outside catering allowed?', a: 'Catering policies are being finalised. Our team will share the current options when you enquire.' },
      { q: 'Can we visit the hall before booking?', a: 'We would be delighted to host you. Send an enquiry and we will arrange a convenient time.' },
      { q: 'How far in advance should we book?', a: 'For weddings we suggest enquiring as early as possible. Our team can confirm availability for your dates.' },
    ],
    cta: {
      label: 'Plan Your Celebration',
      title: 'Plan Your Celebration',
      text: 'Tell us about your occasion and preferred date — we will check availability and get back to you.',
    },
    whatsappTopic: 'VMA Hall',
  },
  {
    slug: 'farmhouse',
    name: 'VMA Farmhouse',
    shortName: 'Farmhouse',
    path: '/properties/farmhouse',
    card: 'A private retreat with a swimming pool, beautiful greenery, and spaces to unwind.',
    tagline: 'A private tropical retreat',
    heroTitle: 'Your Private Retreat, Surrounded by Green',
    heroText: 'A swimming pool, a welcoming house and lush landscaped grounds — entirely yours for the day.',
    hero: 'farmTropicalPool',
    cardImage: 'farmWoodHouse',
    intro: {
      title: 'Space to Breathe, Room to Celebrate',
      body: [
        'VMA Farmhouse is a private escape where the pace slows down. Spend the day by the pool, gather on the lawn, or simply enjoy the greenery with the people you love.',
        'It is an easy choice for birthdays, family get-togethers, small celebrations, photoshoots and weekend breaks.',
      ],
      image: 'farmWoodHouse',
    },
    sections: [
      {
        eyebrow: 'Swimming Pool',
        title: 'A Pool at the Heart of the Retreat',
        body: 'The swimming pool anchors the property — a place for long afternoons, laughter and golden-hour gatherings. Pool dimensions and depth details will be confirmed.',
        image: 'farmOceanPool',
      },
      {
        eyebrow: 'The House',
        title: 'A Comfortable Farmhouse',
        body: 'A private house on the grounds provides indoor space to relax, freshen up and gather. Room count and overnight options will be confirmed by our team.',
        image: 'farmPoolCorner',
      },
      {
        eyebrow: 'Greenery & Outdoors',
        title: 'Lawns, Gardens and Open Skies',
        body: 'Landscaped outdoor spaces offer room for games, picnics, outdoor dining and small celebrations beneath the trees.',
        image: 'farmGarden',
      },
    ],
    occasionsTitle: 'Perfect For',
    occasions: ['Day Outings', 'Family Gatherings', 'Birthdays', 'Private Parties', 'Weekend Relaxation', 'Photoshoots'],
    details: [
      { label: 'Guest Capacity', value: TBC, icon: 'users' },
      { label: 'Pool Dimensions', value: TBC, icon: 'waves' },
      { label: 'Overnight Stay', value: TBC, icon: 'bed' },
      { label: 'Check-in', value: TBC, icon: 'clock' },
      { label: 'Check-out', value: TBC, icon: 'clock' },
      { label: 'Facilities', value: TBC, icon: 'sparkles' },
    ],
    amenities: [
      { label: 'Swimming pool', icon: 'waves', confirmed: true },
      { label: 'Private house', icon: 'home', confirmed: true },
      { label: 'Landscaped greenery', icon: 'leaf', confirmed: true },
      { label: 'Outdoor lawn', icon: 'trees', confirmed: false },
      { label: 'Parking', icon: 'car', confirmed: false },
      { label: 'Kitchen / catering', icon: 'utensils', confirmed: false },
    ],
    gallery: ['farmTropicalPool', 'farmWoodHouse', 'farmOceanPool', 'farmPoolCorner', 'farmDuskResort', 'farmGarden'],
    policies: [
      'House rules, noise limits and cancellation policy will be shared on enquiry.',
      'Pool safety guidelines and supervision requirements will be confirmed.',
      'Outside catering, décor and music policies to be confirmed.',
    ],
    location: {
      area: 'Tamil Nadu',
      text: 'Exact address, landmarks and directions will be added here. Please contact us for the precise location.',
    },
    faqs: [
      { q: 'Is the farmhouse available for overnight stays?', a: 'Overnight availability is being confirmed. Send an enquiry and we will let you know.' },
      { q: 'What are the check-in and check-out times?', a: 'Timings will be confirmed with your booking.' },
      { q: 'Can we host a birthday party?', a: 'Birthdays are one of the occasions the farmhouse is well suited to. Share your plans and we will help.' },
    ],
    cta: {
      label: 'Plan Your Escape',
      title: 'Plan Your Escape',
      text: 'Share your date and group size and we will help you plan a day or weekend to remember.',
    },
    whatsappTopic: 'VMA Farmhouse',
  },
  {
    slug: 'ecr-villa',
    name: 'VMA ECR Villa',
    shortName: 'ECR Villa',
    path: '/properties/ecr-villa',
    card: 'An elegant villa on ECR for premium stays, relaxation, and private gatherings.',
    tagline: 'Coastal luxury on East Coast Road',
    heroTitle: 'Modern Luxury on East Coast Road',
    heroText: 'A contemporary villa for premium stays, private gatherings and weekends that feel like a true escape.',
    hero: 'realVillaAerial',
    cardImage: 'realVillaPoolDay',
    intro: {
      title: 'A Villa Designed for Unhurried Stays',
      body: [
        'Located on Chennai’s East Coast Road, VMA ECR Villa pairs contemporary architecture with tropical landscaping and generous living spaces.',
        'Come for a family weekend, a private celebration or a quiet break from the city.',
      ],
      image: 'realVillaHousePool',
    },
    sections: [
      {
        eyebrow: 'Villa Overview',
        title: 'Architecture That Opens to the Outdoors',
        body: 'Clean lines, large openings and warm materials connect the interiors to terraces and landscaped grounds. Full floor plans and room details will be confirmed.',
        image: 'realVillaExterior',
      },
      {
        eyebrow: 'Accommodation',
        title: 'Rest, Properly',
        body: 'Comfortable bedrooms and relaxed living spaces for families and small groups. Number of bedrooms and bedding configurations will be confirmed.',
        image: 'realVillaLiving',
      },
      {
        eyebrow: 'Outdoor Spaces',
        title: 'Terrace, Deck and Pool',
        body: 'Spend the evenings outdoors on the terrace and deck. Pool timings and access details will be shared by our team.',
        image: 'realVillaPoolEvening',
      },
    ],
    occasionsTitle: 'Ideal For',
    occasions: ['Luxury Stays', 'Family Weekends', 'Private Gatherings', 'Weekend Getaways', 'Relaxation'],
    details: [
      { label: 'Bedrooms', value: TBC, icon: 'bed' },
      { label: 'Guest Capacity', value: TBC, icon: 'users' },
      { label: 'Pool', value: TBC, icon: 'waves' },
      { label: 'Check-in', value: TBC, icon: 'clock' },
      { label: 'Check-out', value: TBC, icon: 'clock' },
      { label: 'Facilities', value: TBC, icon: 'sparkles' },
    ],
    amenities: [
      { label: 'Bedrooms', icon: 'bed', confirmed: false },
      { label: 'Living spaces', icon: 'sofa', confirmed: false },
      { label: 'Swimming pool', icon: 'waves', confirmed: true },
      { label: 'Outdoor terrace', icon: 'sun', confirmed: false },
      { label: 'Parking', icon: 'car', confirmed: false },
      { label: 'Kitchen', icon: 'utensils', confirmed: false },
    ],
    gallery: ['realVillaPoolDay', 'realVillaAerial', 'realVillaPoolEvening', 'realVillaPoolNight', 'realVillaTerraceDusk', 'realVillaGazebo', 'realVillaGardenPath', 'realVillaLounger', 'realVillaExterior', 'realVillaLiving', 'realVillaDining', 'realVillaBedroom', 'realVillaBedroom2'],
    guestInfo: [
      'Check-in and check-out timings will be confirmed.',
      'Guest policies, ID requirements and house rules will be shared on booking.',
      'Caretaker, housekeeping and meal options to be confirmed.',
    ],
    location: {
      area: 'East Coast Road (ECR), Chennai',
      text: 'Exact address and directions will be added here. Please contact us for the precise location.',
    },
    faqs: [
      { q: 'How many guests can the villa accommodate?', a: 'Capacity is being confirmed. Share your group size with an enquiry.' },
      { q: 'Is there a swimming pool?', a: 'Yes, the villa has a private pool, open to all guests. Timings and safety guidelines will be shared by our team.' },
      { q: 'Can we host a small gathering?', a: 'Private gatherings are welcome subject to guidelines. Please enquire for details.' },
    ],
    cta: {
      label: 'Discover the Villa',
      title: 'Discover the Villa',
      text: 'Tell us your dates and group size and we will share availability and details.',
    },
    whatsappTopic: 'VMA ECR Villa',
  },
]

export const getProperty = (slug: string) => properties.find((p) => p.slug === slug)
