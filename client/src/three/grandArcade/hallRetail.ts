import { hallGlass, leftBays, rightBays } from './bays'
import { shop, type Shop, type ShopKind } from './retailTypes'

// Inward from St Andrew’s Street. Depths are estimates within the party
// walls of w273015950. John Lewis steps from x−14 to x−10 at s40.37.
// K3/K4 has no confirmed long-term tenant.
// https://www.novaloca.com/propertydocuments/34_191A3U00_e9fc649e-1a96-42a2-8766-664a7a75cea5.pdf
// https://www.grandarcade.co.uk/stores/
type Unit = readonly [stock: string, name: string, kind: ShopKind, depth: number]
const left = [
  ['bubble', 'Bubbleology', 'food', 5.6],
  ['nobody', 'Nobody’s Child', 'fashion', 8.8],
  ['pandora', 'Pandora', 'jewels', 8.4],
  ['kiko', 'KIKO Milano', 'beauty', 8.8],
  ['rituals', 'Rituals', 'beauty', 8.6],
  ['kuoni', 'Kuoni', 'service', 5.3],
  ['doughnuts', 'Krispy Kreme', 'food', 5.3],
  ['anonymous', '', 'home', 5.3],
] as const satisfies readonly Unit[]
const right = [
  ['uniqlo', 'UNIQLO', 'fashion', 13.4],
  ['hollister', 'Hollister', 'fashion', 10],
  ['schuh', 'schuh', 'shoes', 9],
  ['north', 'The North Face', 'fashion', 9.6],
  ['miele', 'Miele', 'tech', 9.5],
  ['gant', 'GANT', 'fashion', 9],
] as const satisfies readonly Unit[]
export type Stock = Exclude<(typeof left | typeof right)[number][0], 'uniqlo'>

function row(side: number, bays: number[], units: typeof left | typeof right) {
  let i = 0
  return units.map(([stock, name, kind, depth]) => {
    const first = bays[i]
    const flagship = stock === 'uniqlo'
    i += flagship ? 3 : 1
    const last = bays[i]
    // A bronze return steps into the street end of UNIQLO. The last
    // kiosk meets the splayed John Lewis wall. Keep the entrances fixed.
    const trim = flagship ? 0.78 : stock === 'anonymous' ? 0.19 : 0
    const width = last - first - 0.5 - trim
    const s = (first + last + side * trim) / 2
    // The three merged bays have unequal widths. Keep the opening centred
    // on the middle one, with both masonry piers inside the display strip.
    const door = flagship ? s - (bays[1] + bays[2]) / 2 : trim / 2
    const opening = flagship ? 2.56 : stock === 'bubble' ? 1.52 : width > 6 ? 2.04 : 1.62
    const head = flagship ? 2.84 : stock === 'rituals' ? 2.77 : width > 6 ? 2.94 : 2.64
    const plan = shop({
      id: 'hall-' + stock,
      name,
      kind,
      wing: 'hall',
      level: 0,
      x: side * hallGlass,
      s,
      yaw: (-side * Math.PI) / 2,
      width,
      depth,
      door,
      opening,
      head,
      height: stock === 'kiko' ? 3.23 : 4.1,
    })
    return { stock, plan, trim }
  })
}

export const hallFronts = [...row(-1, leftBays, left), ...row(1, rightBays, right)]
export const hallShops: Shop[] = hallFronts.map(({ plan }) => plan)
