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
  { key: 'realVillaAerial', alt: 'VMA ECR Villa pool and lawn seen from above', categories: ['VMA ECR Villa'], aspect: 'landscape' },
  { key: 'farmTropicalPool', alt: 'Swimming pool surrounded by tropical greenery', categories: ['VMA Farmhouse'], aspect: 'landscape' },
  { key: 'realHallStage', alt: 'VMA Hall stage dressed with garlands', categories: ['VMA Hall','Celebrations'], aspect: 'landscape' },
  { key: 'farmLawn', alt: 'Decorated chairs on a green lawn', categories: ['VMA Farmhouse', 'Celebrations'], aspect: 'landscape' },
  { key: 'realVillaPoolNight', alt: 'VMA ECR Villa garden and pool lit up at night', categories: ['VMA ECR Villa'], aspect: 'landscape' },
  { key: 'weddingGazebo', alt: 'Outdoor wedding gazebo with floral décor', categories: ['Celebrations', 'Architecture'], aspect: 'square' },
  { key: 'realHallFront', alt: 'VMA Hall building from the street', categories: ['VMA Hall','Architecture'], aspect: 'landscape' },
  { key: 'farmWoodHouse', alt: 'Farmhouse with timber roof beside the pool', categories: ['VMA Farmhouse', 'Architecture'], aspect: 'landscape' },
  { key: 'realVillaPoolDay', alt: 'VMA ECR Villa pool and lawn among coconut palms', categories: ['VMA ECR Villa','Architecture'], aspect: 'landscape' },
  { key: 'weddingBouquet', alt: 'Bridal bouquet in warm light', categories: ['Celebrations'], aspect: 'portrait' },
  { key: 'realHallEntrance', alt: 'VMA Hall entrance with decorated elephant statues', categories: ['VMA Hall','Architecture'], aspect: 'landscape' },
  { key: 'farmOceanPool', alt: 'Infinity pool and palms', categories: ['VMA Farmhouse'], aspect: 'landscape' },
  { key: 'realVillaTerraceDusk', alt: 'VMA ECR Villa rooftop terrace at dusk', categories: ['VMA ECR Villa'], aspect: 'landscape' },
  { key: 'weddingCouple', alt: 'Couple celebrating in a garden', categories: ['Celebrations'], aspect: 'landscape' },
  { key: 'realHallSeating', alt: 'VMA Hall seating facing the stage', categories: ['VMA Hall'], aspect: 'landscape' },
  { key: 'farmGarden', alt: 'Landscaped garden path with flowering shrubs', categories: ['VMA Farmhouse'], aspect: 'portrait' },
  { key: 'realVillaLiving', alt: 'VMA ECR Villa living room', categories: ['VMA ECR Villa'], aspect: 'landscape' },
  { key: 'realHallKolam', alt: 'Welcome kolam at the VMA Hall entrance', categories: ['VMA Hall','Celebrations'], aspect: 'landscape' },
  { key: 'realVillaGazebo', alt: 'VMA ECR Villa thatched rooftop gazebo', categories: ['VMA ECR Villa','Architecture'], aspect: 'landscape' },
  { key: 'realHallDining', alt: 'VMA Hall dining area', categories: ['VMA Hall'], aspect: 'landscape' },
  { key: 'realVillaBedroom', alt: 'VMA ECR Villa bedroom', categories: ['VMA ECR Villa'], aspect: 'landscape' },
  { key: 'realHallOfferings', alt: 'Ceremony fruit and sweet trays at VMA Hall', categories: ['VMA Hall','Celebrations'], aspect: 'landscape' },
  { key: 'realVillaDining', alt: 'VMA ECR Villa dining area', categories: ['VMA ECR Villa'], aspect: 'landscape' },
  { key: 'realHallChandelier', alt: 'Chandelier inside VMA Hall', categories: ['VMA Hall'], aspect: 'landscape' },
]

export const homeGallery: { key: PhotoKey; alt: string }[] = [
  { key: 'realHallStage', alt: 'VMA Hall stage dressed with garlands' },
  { key: 'realVillaTerraceDusk', alt: 'VMA ECR Villa rooftop terrace at dusk' },
  { key: 'farmOceanPool', alt: 'Resort-style pool with palms' },
  { key: 'realVillaPoolDay', alt: 'VMA ECR Villa pool and lawn among coconut palms' },
  { key: 'farmLawn', alt: 'Outdoor celebration lawn' },
]
