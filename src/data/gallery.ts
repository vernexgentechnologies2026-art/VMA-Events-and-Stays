import type { PhotoKey } from '../config/images'

export type GalleryCategory = 'VMA Hall' | 'VMA Farmhouse' | 'VMA ECR Villa' | 'Celebrations' | 'Architecture'

export interface GalleryItem {
  key: PhotoKey
  alt: string
  categories: GalleryCategory[]
  aspect: 'landscape' | 'portrait' | 'square'
}

export const galleryCategories: ('All' | GalleryCategory)[] = ['All', 'VMA Hall', 'VMA Farmhouse', 'VMA ECR Villa', 'Celebrations', 'Architecture']

export const galleryItems: GalleryItem[] = [
  { key: 'realVillaPoolNight', alt: 'VMA ECR Villa garden and pool lit up at night', categories: ['VMA ECR Villa'], aspect: 'landscape' },
  { key: 'realHallEntrance', alt: 'VMA Hall entrance with decorated elephant statues', categories: ['VMA Hall', 'Architecture'], aspect: 'landscape' },
  { key: 'realVillaPoolDay', alt: 'VMA ECR Villa pool and lawn among coconut palms', categories: ['VMA ECR Villa', 'Architecture'], aspect: 'landscape' },
  { key: 'realHallInterior', alt: 'Inside VMA Hall — stage and banquet seating', categories: ['VMA Hall'], aspect: 'landscape' },
  { key: 'realVillaTerraceDusk', alt: 'VMA ECR Villa rooftop terrace and gazebo at dusk', categories: ['VMA ECR Villa'], aspect: 'landscape' },
  { key: 'hallBallroom', alt: 'Grand banquet hall with chandeliers and round tables', categories: ['VMA Hall'], aspect: 'landscape' },
  { key: 'farmTropicalPool', alt: 'Swimming pool surrounded by tropical greenery', categories: ['VMA Farmhouse'], aspect: 'landscape' },
  { key: 'villaModern', alt: 'Contemporary white villa with pool', categories: ['VMA ECR Villa', 'Architecture'], aspect: 'landscape' },
  { key: 'hallFloralAisle', alt: 'Floral wedding aisle with gold chairs', categories: ['VMA Hall', 'Celebrations'], aspect: 'portrait' },
  { key: 'farmLawn', alt: 'Decorated chairs on a green lawn', categories: ['VMA Farmhouse', 'Celebrations'], aspect: 'landscape' },
  { key: 'weddingGazebo', alt: 'Outdoor wedding gazebo with floral décor', categories: ['Celebrations', 'Architecture'], aspect: 'square' },
  { key: 'hallBanquet', alt: 'Bright banquet hall set for a reception', categories: ['VMA Hall'], aspect: 'landscape' },
  { key: 'villaBedroom', alt: 'Elegant villa bedroom with wooden accents', categories: ['VMA ECR Villa'], aspect: 'landscape' },
  { key: 'farmWoodHouse', alt: 'Farmhouse with timber roof beside the pool', categories: ['VMA Farmhouse', 'Architecture'], aspect: 'landscape' },
  { key: 'weddingBouquet', alt: 'Bridal bouquet in warm light', categories: ['Celebrations'], aspect: 'portrait' },
  { key: 'villaDusk', alt: 'Modern villa glowing at dusk', categories: ['VMA ECR Villa', 'Architecture'], aspect: 'landscape' },
  { key: 'hallTable', alt: 'Reception table with floral centrepiece', categories: ['VMA Hall', 'Celebrations'], aspect: 'landscape' },
  { key: 'villaLiving', alt: 'Villa living room with natural light', categories: ['VMA ECR Villa'], aspect: 'landscape' },
  { key: 'farmOceanPool', alt: 'Infinity pool and palms', categories: ['VMA Farmhouse'], aspect: 'landscape' },
  { key: 'weddingCouple', alt: 'Couple celebrating in a garden', categories: ['Celebrations'], aspect: 'landscape' },
  { key: 'villaTerrace', alt: 'Villa terrace with pool view', categories: ['VMA ECR Villa', 'Architecture'], aspect: 'landscape' },
  { key: 'farmGarden', alt: 'Landscaped garden path with flowering shrubs', categories: ['VMA Farmhouse'], aspect: 'portrait' },
  { key: 'hallTableLong', alt: 'Long banquet table with elegant place settings', categories: ['VMA Hall'], aspect: 'landscape' },
]

export const homeGallery: { key: PhotoKey; alt: string }[] = [
  { key: 'realVillaTerraceDusk', alt: 'VMA ECR Villa rooftop terrace and gazebo at dusk' },
  { key: 'weddingBouquet', alt: 'Wedding bouquet' },
  { key: 'farmOceanPool', alt: 'Resort-style pool with palms' },
  { key: 'realVillaPoolDay', alt: 'VMA ECR Villa pool and lawn among coconut palms' },
  { key: 'farmLawn', alt: 'Outdoor celebration lawn' },
]
