/**
 * Centralised image library.
 * Values are either an Unsplash photo id (temporary placeholder) or `local:<name>` for the
 * client's own photography, served from /public/photos as <name>-800.webp and <name>-1600.webp.
 * Every page reads from this file.
 * Components fall back to a branded placeholder if an image fails to load.
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}`

const LOCAL = 'local:'
const LOCAL_WIDTHS = [800, 1600] as const
const localSrc = (name: string, w: number) =>
  `/photos/${name}-${w <= LOCAL_WIDTHS[0] ? LOCAL_WIDTHS[0] : LOCAL_WIDTHS[1]}.webp`

export const img = (id: string, w = 1200, q = 75) =>
  id.startsWith(LOCAL) ? localSrc(id.slice(LOCAL.length), w) : `${u(id)}?auto=format&fit=crop&w=${w}&q=${q}`

export const photos = {
  // Client's own photography
  realHallFront: 'local:hall-front',
  realHallEntrance: 'local:hall-entrance-elephants',
  realHallStage: 'local:hall-stage',
  realHallSeating: 'local:hall-seating',
  realHallDining: 'local:hall-dining',
  realHallChandelier: 'local:hall-chandelier',
  realHallKolam: 'local:hall-kolam',
  realHallOfferings: 'local:hall-offerings',
  realHallLift: 'local:hall-lift',
  realVillaPoolDay: 'local:villa-pool-day',
  realVillaTerraceDusk: 'local:villa-terrace-dusk',
  realVillaPoolNight: 'local:villa-pool-night',
  realVillaAerial: 'local:villa-aerial',
  realVillaHousePool: 'local:villa-house-pool',
  realVillaPoolEvening: 'local:villa-pool-evening',
  realVillaExterior: 'local:villa-exterior',
  realVillaGardenPath: 'local:villa-garden-path',
  realVillaLounger: 'local:villa-lounger',
  realVillaGazebo: 'local:villa-gazebo',
  realVillaLiving: 'local:villa-living',
  realVillaBedroom: 'local:villa-bedroom',
  realVillaBedroom2: 'local:villa-bedroom-2',
  realVillaDining: 'local:villa-dining',
  // Celebrations
  weddingGazebo: '1523438885200-e635ba2c371e',
  weddingBouquet: '1519741497674-611481863552',
  weddingCouple: '1583939003579-730e3918a45a',
  weddingPalms: '1606216794074-735e91aa2c92',
  weddingRings: '1465495976277-4387d4b0b4c6',
  // Farmhouse
  farmTropicalPool: '1520250497591-112f2f40a3f4',
  farmWoodHouse: '1566073771259-6a8506099945',
  farmOceanPool: '1540541338287-41700207dee6',
  farmPoolCorner: '1512917774080-9991f1c4c750',
  farmDuskResort: '1571896349842-33c89424de2d',
  farmLawn: '1522673607200-164d1b6ce486',
  farmGarden: '1585320806297-9794b3e4eeae',
} as const

export type PhotoKey = keyof typeof photos
export const photo = (key: PhotoKey, w = 1200, q = 75) => img(photos[key], w, q)

/** srcSet string for the given widths (local photos use their two pre-sized files). */
export const photoSrcSet = (key: PhotoKey, widths: number[]) => {
  const id: string = photos[key]
  if (id.startsWith(LOCAL)) {
    const name = id.slice(LOCAL.length)
    return LOCAL_WIDTHS.map((n) => `${localSrc(name, n)} ${n}w`).join(', ')
  }
  return widths.map((n) => `${img(id, n)} ${n}w`).join(', ')
}
