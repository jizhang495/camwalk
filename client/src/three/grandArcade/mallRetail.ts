import { mallFar, mallNear } from './plan'
import { shop, type Shop, type ShopKind } from './retailTypes'
import { mallPiers } from './upperGalleries'

// From the central court towards Lion Yard, w1539098580–85 and
// w1539104500–08. Fit the public sales floors inside the longer units.
// SU13 was vacant in July 2026. Sunglass Hut opens around the corner in the court.
// https://www.novaloca.com/propertydocuments/34_191A3U00_e9fc649e-1a96-42a2-8766-664a7a75cea5.pdf
type Unit =
  | readonly [stock: string, name: string, kind: ShopKind, depth: number]
  | readonly ['empty' | 'sunglass']
const far = [
  ['office', 'Office', 'shoes', 8.4],
  ['oliver', 'Oliver Bonas', 'fashion', 9.2],
  ['apple', 'Apple', 'tech', 12.8],
  ['empty'],
  ['mango', 'Mango', 'fashion', 9.6],
  ['jd', 'JD Sports', 'shoes', 9.8],
] as const satisfies readonly Unit[]
const near = [
  ['sunglass'],
  ['swarovski', 'Swarovski', 'jewels', 7.1],
  ['vodafone', 'Vodafone', 'tech', 7.2],
  ['tag', 'TAG Heuer', 'jewels', 7.6],
  ['beaverbrooks', 'Beaverbrooks', 'jewels', 8.2],
  ['tyrwhitt', 'Charles Tyrwhitt', 'fashion', 8.6],
  ['skechers', 'Skechers', 'shoes', 9.2],
  ['levis', 'Levi’s', 'fashion', 8.4],
  ['three', 'Three', 'tech', 6.4],
] as const satisfies readonly Unit[]

type Stock = (typeof far | typeof near)[number][0]

export function mallOpening(stock: Stock, width: number) {
  if (stock === 'apple' || stock === 'jd') return 2.54
  return Math.min(2.84, Math.max(1.94, width * 0.36))
}

export function mallHead(stock: Stock) {
  if (stock === 'apple') return 2.74
  if (stock === 'oliver') return 3.1
  if (stock === 'swarovski') return 2.7
  if (stock === 'levis') return 2.92
  if (stock === 'skechers') return 2.98
  if (stock === 'jd') return 2.95
  return 3.15
}

// JD's separate campaign window abuts the north escalator well. Only
// the wider bay, up to the 500 mm pier, opens into the shop.
export const jdPier = 1.72
// The glass display at Three continues past the party wall with Lion Yard.
export const threeReturn = 1.38

function row(side: 'far' | 'near', units: typeof far | typeof near) {
  const edge = side === 'far' ? mallFar : mallNear
  const yaw = Math.atan(edge(13) - edge(12)) + (side === 'far' ? 0 : Math.PI)
  const piers = mallPiers[side]
  return units.map(([stock, name, kind, depth], i) => {
    const a = piers[i],
      b = piers[i + 1]
    const span = Math.hypot(b - a, edge(b) - edge(a)) - 0.5
    const left = stock === 'three' ? threeReturn : 0
    const right = stock === 'jd' ? span / 2 - jdPier + 0.25 : 0
    const width = span - left - right
    const x = (a + b) / 2 + ((left - right) * Math.cos(yaw)) / 2
    const plan =
      name && kind && depth
        ? shop({
            id: 'mall-' + stock,
            name,
            kind,
            wing: 'mall',
            level: 0,
            x,
            s: edge(x),
            yaw,
            width,
            depth,
            door: left ? -left / 2 : 0,
            opening: mallOpening(stock, span),
            head: mallHead(stock),
            // Apple's recessed light panels sit just above the transom.
            // https://www.apple.com/uk/retail/grandarcade/
            height: stock === 'apple' ? 2.94 : 4.1,
          })
        : undefined
    return { stock, plan, span }
  })
}

export const mallFronts = { far: row('far', far), near: row('near', near) }
export const mallRetail: Shop[] = [...mallFronts.far, ...mallFronts.near].flatMap(({ plan }) =>
  plan ? [plan] : []
)
