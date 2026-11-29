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
  realHallInterior: 'local:hall-interior',
  realHallEntrance: 'local:hall-entrance',
  realVillaPoolDay: 'local:villa-pool-day',
  realVillaTerraceDusk: 'local:villa-terrace-dusk',
  realVillaPoolNight: 'local:villa-pool-night',
  // Hall & celebrations
  hallBallroom: '1519167758481-83f550bb49b3',
  hallBanquet: '1464366400600-7168b8af9bc3',
  hallTable: '1511795409834-ef04bbd61622',
  hallTableLong: '1519225421980-715cb0215aed',
  hallFloralAisle: '1469371670807-013ccf25f16a',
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
  // Villa
  villaWhitePool: '1564013799919-ab600027ffc6',
  villaModern: '1613490493576-7fde63acd811',
  villaTerrace: '1600596542815-ffad4c1539a9',
  villaDusk: '1600585154340-be6161a56a0c',
  villaPoolWide: '1602343168117-bb8ffe3e2e9f',
  villaDeck: '1584132967334-10e028bd69f7',
  villaBedroom: '1582719478250-c89cae4dc85b',
  villaBedroom2: '1578683010236-d716f9a3f461',
  villaLiving: '1583847268964-b28dc8f51f92',
  villaLiving2: '1600210492486-724fe5c67fb0',
  villaBath: '1507652313519-d4e9174996dd',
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
