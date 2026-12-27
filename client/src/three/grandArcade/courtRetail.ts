import type { Vec2 } from '../../geo'
import { first } from './levels'
import { mallHead, mallOpening } from './mallRetail'
import { court } from './plan'
import { shop, type Shop, type ShopKind } from './retailTypes'
import { courtSides } from './upperCourt'

// Ground and gallery frontages from the April 2026 letting plan. The
// rooms use estimated depths behind the photographed glazed bays.
// https://www.novaloca.com/propertydocuments/34_191A3U00_e9fc649e-1a96-42a2-8766-664a7a75cea5.pdf
type Line = { a: Vec2; b: Vec2 }
type Unit = [id: string, name: string, kind: ShopKind, depth: number]
type Layout = {
  level?: Shop['level']
  opening?: number
  head?: number
  // Measured along the wall from each end to the glass, then from
  // the glass to the clear room inside the party walls.
  ends?: Vec2
  trim?: Vec2
}

function frontage({ a, b }: Line, [id, name, kind, depth]: Unit, layout: Layout = {}) {
  const { level = 1, opening = 2.11, head = 3.12 } = layout
  const [left, right] = layout.ends ?? [0, 0]
  const [trimLeft, trimRight] = layout.trim ?? [0.146, 0.146]
  const dx = b[0] - a[0],
    ds = b[1] - a[1]
  const span = Math.hypot(dx, ds)
  const width = span - left - right
  const offset = (left - right) / 2
  const door = (trimRight - trimLeft) / 2
  const t = 0.5 + (offset - door) / span
  const plan = shop({
    id: 'court-' + id,
    name,
    kind,
    wing: 'court',
    level,
    depth,
    opening,
    head,
    door,
    x: a[0] + dx * t,
    s: a[1] + ds * t,
    yaw: Math.atan2(ds, dx),
    width: width - trimLeft - trimRight,
    height: level === 2 ? 3.24 : level === 1 ? 4.12 : 4.1,
  })
  return { plan, width, offset }
}

const ground = (i: number) => ({ a: court[i], b: court[i + 1] })
const gallery = (kind: 'coffee' | 'hobbs' | 'window') =>
  courtSides.find((side) => side.base === first && side.kind === kind)!
const length = ({ a, b }: Line) => Math.hypot(b[0] - a[0], b[1] - a[1])
const near = gallery('window')
const white = 7.7
const far: Layout = { level: 0, ends: [0.36, 0.36], head: 3.14 }
const corner = ground(8)
const sunglass = 8.12

// At Fraser Hart and Starbucks the left display extends in front of the
// South staircase. Leave the glazed bay intact but step the room in.
// Sunglass Hut's short return on the main mall is a display only.
export const courtFronts = {
  fraser: frontage(ground(4), ['fraser', 'Fraser Hart', 'jewels', 6.05], {
    ...far,
    opening: 2.24,
    trim: [2.02, 0.04],
  }),
  martens: frontage(ground(5), ['martens', 'Dr. Martens', 'shoes', 8.6], {
    ...far,
    opening: 2.3,
    trim: [0.04, 0.04],
  }),
  sunglass: frontage(corner, ['sunglass', 'Sunglass Hut', 'fashion', 5.5], {
    level: 0,
    opening: mallOpening('sunglass', sunglass),
    head: mallHead('sunglass'),
    ends: [1.2, length(corner) - 1.2 - sunglass],
    trim: [0, 0],
  }),
  starbucks: frontage(gallery('coffee'), ['starbucks', 'Starbucks', 'food', 6.1], {
    ends: [0.56, 0],
    trim: [1.55, 0.146],
  }),
  hobbs: frontage(gallery('hobbs'), ['hobbs', 'Hobbs', 'fashion', 8.5]),
  sostrene: frontage(near, ['sostrene', 'Søstrene Grene', 'home', 9.2], { ends: [0, white] }),
  white: frontage(near, ['white', 'The White Company', 'home', 8.6], {
    ends: [length(near) - white, 0],
    trim: [0.146, 0.42],
  }),
  castle: frontage(near, ['castle', 'Castle Fine Art', 'home', 9.8], {
    level: 2,
    head: 2.63,
    trim: [0.146, 0.42],
  }),
}

export const courtRetail: Shop[] = Object.values(courtFronts).map(({ plan }) => plan)
