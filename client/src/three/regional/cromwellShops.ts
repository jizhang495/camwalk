import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { displayCase, type Display } from '../blocks/shopDisplays'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { panel, sheet } from './homeFinish'
import { coat, frameOn, onPlan, slope, wall, type Bed, type Plane } from './planBlocks'

// 23 to 33 Cromwell Road: four shops with flats above and two houses, one range of red-brown brick
// under a hipped roof of brown tiles. The whole front, with its signs, is seen in
// https://www.geograph.org.uk/photo/7960360 (17 January 2025, Hugh Venables).
// The Environment Agency survey flown on 11 December 2019 gives the depth of 8 m, the eaves, the
// ridge and the flat rooms behind the shops. It lies about 3.5 m east of the map. No photograph of
// the back was found, so its windows are an estimate. The age of the range is unknown.
export const brick = { ...coat('brick:#7a594b'), scale: coat('brick').scale * 1.4 },
  cover = 'plain:#443b35',
  /** The same brick on boxes, which take no gain. */
  boxes = 'brick:#a08276',
  white = '#e9e8e2',
  gutter = 'metal:#26292b'
export const size = { deep: 8, eaves: 5.9, ridge: 8.5, over: 0.4 }
export const pitch = (size.ridge - size.eaves) / (size.deep / 2)
/** Both parts of the range share the ground floor of the shops, so that the roofs meet. */
let common: number | undefined
const datum = () =>
  (common ??= foundationLevel(region.buildings.find(({ id }) => id === 'w132620052') as Feature))
export function onParade(k: Kit, site: Feature, a: Vec2, b: Vec2, paint: (bed: Bed) => void) {
  const level = k.scope === 'building' ? 0 : datum()
  const shift = k.scope === 'building' ? 0 : level - foundationLevel(site)
  k.at(0, shift, 0, 0, () => onPlan(k, site, frameOn(a, b), size.eaves, (bed) => paint({ ...bed, level })))
}
export const front: Plane = [0, pitch, size.eaves],
  rear: Plane = [0, -pitch, size.eaves + pitch * size.deep]
const line = (y: number) => size.eaves - pitch * y

/** A window with upright bars at shares of its width and, if any, a bar across the top lights. */
export type Pane = { x: number; w: number; low: number; h: number; posts?: number[]; bar?: number; frame?: string }
const rooms = ['glass:#4a5760', 'glass:#8f989a', 'glass:#a9b0af', 'glass:#5c6970']
export function pane(k: Kit, { x, w, low, h, posts = [], bar, frame = white }: Pane) {
  const z = -0.06,
    y = low + h / 2,
    f = 0.055
  sheet(k, x - w / 2 + 0.02, x + w / 2 - 0.02, low + 0.02, low + h - 0.02, z + 0.004, frame === white ? rooms[Math.round(x * 3) % rooms.length] : 'glass:#2f3a40')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - f / 2), y, z + 0.035, f, h, 0.07, frame)
    k.box(x, y + s * (h / 2 - f / 2), z + 0.035, w - 2 * f, f, 0.07, frame)
  }
  for (const p of posts) k.box(x + (p - 0.5) * w, y, z + 0.032, 0.06, h - 2 * f, 0.064, frame)
  if (bar) k.box(x, low + h * bar, z + 0.03, w - 2 * f, 0.05, 0.06, frame)
  k.box(x, low - 0.03, 0.025, w + 0.12, 0.06, 0.13, frame === white ? white : '#3a4046')
}
export const holes = (panes: Pane[]) => panes.map(({ x, w, low, h }) => ({ x, w, low, top: low + h, deep: 0.08 }))

export function eaves(k: Kit, a: number, b: number) {
  const { over } = size,
    y = line(over)
  k.box((a + b) / 2, y - 0.09, over - 0.015, b - a, 0.17, 0.03, white)
  k.box((a + b) / 2, y - 0.165, over / 2 - 0.01, b - a, 0.03, over - 0.02, white)
  k.rod(a, y - 0.03, over + 0.05, b, y - 0.03, over + 0.05, 0.055, gutter, 6)
}
export function ridge(k: Kit, a: Vec2, b: Vec2, from: number, to = from) {
  k.rod(a[0], from + 0.01, -a[1], b[0], to + 0.01, -b[1], 0.1, 'brick:#7a6358', 6)
}
export function roofs(bed: Bed, ringFront: Vec2[], ringRear: Vec2[]) {
  slope(bed, ringFront, front, cover)
  slope(bed, ringRear, rear, cover)
}
/** Brick stack with an oversailing head. */
export function stack(k: Kit, u: number, v: number, wide: number, deep: number, foot: number, top: number, pots: number[]) {
  const red = boxes
  k.box(u, (foot + top) / 2, -v, wide, top - foot, deep, red)
  k.box(u, top - 0.2, -v, wide + 0.1, 0.12, deep + 0.1, red)
  k.box(u, top - 0.05, -v, wide + 0.18, 0.12, deep + 0.18, red)
  for (const p of pots) k.cyl(u, top + 0.2, -v + p, 0.11, 0.13, 0.42, '#9a5a45', 8)
}
export function pipe(k: Kit, x: number, top: number, foot = -0.1, paint = gutter) {
  k.cyl(x, (top + foot) / 2, 0.07, 0.04, 0.04, top - foot, paint, 8)
}

/** One shop front between piers: glazing stands back, stock behind it, sign board on top. */
export type Shop = {
  from: number
  to: number
  pier: string
  board: string
  /** Bottom and top of the sign board. */
  sign: [number, number]
  /** Frame of the glass, and the riser under it. */
  frame: string
  riser: string
  room?: (k: Kit) => void
  parts: {
    kind: 'case' | 'door' | 'pane' | 'solid'
    from: number
    to: number
    stock?: Display
    paint?: string
    double?: boolean
    privateDoor?: boolean
  }[]
}
const inset = 0.36
export function shopFront(k: Kit, shop: Shop, index: number) {
  const { from, to, pier, board, sign, frame, riser, parts } = shop
  const [low, high] = sign,
    head = low - 0.02,
    x = (from + to) / 2
  // The architect’s office retains its original frosted panes and backing.
  const glass = 'plateGlass:#aec3c5'
  if (shop.room) shop.room(k)
  else sheet(k, from, to, -0.1, low + 0.1, -inset - 0.02, '#3b3734')
  k.box(x, low, -inset / 2 - 0.006, to - from - 0.02, 0.05, inset - 0.012, frame)
  k.box(x, 0.0, -inset / 2, to - from - 0.02, 0.05, inset, 'stone:#9d978c')
  k.box(x, (low + high) / 2, 0.06, to - from - 0.06, high - low, 0.14, board)
  k.box(x, high + 0.03, 0.1, to - from - 0.02, 0.05, 0.24, frame)
  let at = from
  const post = (a: number, b: number) => {
    if (b - a > 0.02) k.box((a + b) / 2, low / 2, -inset / 2 + 0.03, b - a, low, inset + 0.04, pier)
  }
  for (const part of parts) {
    post(at, part.from)
    at = part.to
    const w = part.to - part.from,
      mid = (part.from + part.to) / 2
    k.at(mid, 0, -inset, 0, () => {
      if (part.kind === 'case')
        displayCase(k, w, head, frame, shop.room ? 'clear' : part.stock ?? 'shelves', index + Math.round(mid))
      else if (part.kind === 'solid') k.box(0, head / 2, 0.2, w, head, 0.3, part.paint ?? frame)
      else if (part.kind === 'pane') {
        k.box(0, 0.2, 0.17, w, 0.4, 0.28, riser)
        k.box(0, head / 2 + 0.2, 0.2, w, head - 0.4, 0.02, shop.room ? glass : 'glass:#9fb0ae')
        if (!shop.room) k.box(0, 1.24, 0.214, w - 0.1, 1.66, 0.006, '#b7c8c4')
        for (const y of [0.42, 2.09, head - 0.03]) k.box(0, y, 0.24, w, 0.055, 0.08, frame)
        for (const s of [-1, 1]) k.box(s * (w / 2 - 0.03), head / 2 + 0.2, 0.24, 0.06, head - 0.4, 0.08, frame)
      } else {
        const paint = part.paint ?? frame,
          leaves = part.double ? 2 : 1
        k.box(0, head / 2, 0.17, w, head, 0.02, shop.room && !part.privateDoor ? glass : 'glass:#39444a')
        for (let i = 0; i < leaves; i++) {
          const c = ((i + 0.5) / leaves - 0.5) * w,
            half = w / leaves / 2
          for (const s of [-1, 1]) k.box(c + s * (half - 0.045), 1.04, 0.21, 0.09, 2.08, 0.06, paint)
          k.box(c, 0.2, 0.208, 2 * half - 0.18, 0.4, 0.054, paint)
          k.box(c, 0.96, 0.206, 2 * half - 0.18, 0.08, 0.05, paint)
          k.box(c + (i || leaves === 1 ? -1 : 1) * (half - 0.14), 1.08, 0.26, 0.03, 0.3, 0.04, 'metal:#b9bcbc')
        }
        k.box(0, 2.1, 0.21, w, 0.07, 0.07, paint)
        k.box(0, head - 0.03, 0.21, w, 0.06, 0.07, paint)
      }
    })
  }
  post(at, to)
}
export { panel, wall }
export type { Bed }
