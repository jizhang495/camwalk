import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archBricks, side, type Item } from './catharineParts'
import { door } from './clareDoor'
import { archRing, lights, lintel, pitch, sash, sill, wall, type Opening, type Site } from './gwydirParts'
import { coat, dim, type Coat } from './homeFinish'

// Colours and openings shared by the older houses of lower Castle Street and
// Bell's Court. Colours were read from the photographs which each model names.
export const gault = coat('gault:#b8a680'),
  oldGault = coat('gault:#a89973'),
  pale = coat('gault:#b8aa8c'),
  red = coat('brick:#9a5440'),
  render = coat('render:#e3dccb'),
  brownTile = coat('plain:#55423a'),
  slates = coat('slate:#6d7276'),
  darkSlates = coat('slate:#56595c'),
  white = '#efece2',
  stone = '#cfc6b2',
  gutter = '#2b2c2c'

type Look = {
  /** Panes across, and rows in each sash. */
  lights?: number
  rows?: number
  frame?: string
  head?: 'brick' | 'painted' | 'arch' | 'none'
  sill?: string
  coat?: Coat
  blind?: number
}
export const sashes = (at: number, w: number, low: number, top: number, look: Look = {}): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.09,
  arch: look.head === 'arch' ? 0.09 : undefined,
  paint: (k, o, own) => {
    const { frame = white } = look
    sash(k, o, { frame, lights: look.lights ?? 3, rows: look.rows ?? 2, blind: look.blind })
    if (look.head === 'arch') archBricks(k, o, 0.09, look.coat ?? own)
    else if (look.head === 'painted') lintel(k, o, white, 0.24, 0.05, 0.12)
    else if (look.head !== 'none') bricksOver(k, o, look.coat ?? own)
    sill(k, o, look.sill ?? stone)
  },
})
/** Flat arch of bricks on end, a shade lighter than the wall. */
function bricksOver(k: Kit, o: Opening, own: Coat) {
  const n = Math.round((o.w + 0.2) / 0.08)
  const tint = own === red ? '#8f4a38' : '#b9a881'
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n - 0.5
    k.box(o.x + t * (o.w + 0.16), o.top + 0.115, 0, 0.068, 0.22, 0.02, i % 3 ? tint : dim(tint, 0.92), 0, 0, -t * 0.42) // prettier-ignore
  }
}
export const casement = (
  at: number,
  w: number,
  low: number,
  top: number,
  parts = 2,
  bars = 2,
  frame = white
): Item => ({
  // prettier-ignore
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.06,
  paint: (k, o) => {
    lights(k, o, { frame, parts, bars })
    sill(k, o, frame === white ? white : stone, 0.06)
  },
})
export const entrance = (
  at: number,
  w: number,
  top: number,
  paint: string,
  { over = 0, round = false, ring = '', kind = 'panels' as 'panels' | 'glazed' | 'boards' } = {}
): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  top,
  deep: 0.14,
  paint: (k, o) => {
    o.round = round
    door(k, o, { paint, over, kind })
    if (ring) archRing(k, o, ring, 0.2, 0.1)
  },
})

/** A dormer with a flat lead top. Its window stands `set` behind the wall below. */
export function dormer(
  k: Kit,
  x: number,
  { y, w, h, set, deep, parts = 2, bars = 2, cheek = white }: { y: number; w: number; h: number; set: number; deep: number; parts?: number; bars?: number; cheek?: string } // prettier-ignore
) {
  k.at(x, 0, -set, 0, () => {
    for (const s of [-1, 1]) k.box((s * (w + 0.1)) / 2, y + h / 2, -deep / 2, 0.08, h + 0.08, deep, cheek)
    lights(k, { x: 0, w, low: y, top: y + h, deep: 0.03 }, { parts, bars })
    k.box(0, y + h + 0.07, -deep / 2 + 0.06, w + 0.34, 0.09, deep + 0.18, '#8d9296')
    k.box(0, y - 0.05, 0.05, w + 0.24, 0.08, 0.16, white)
  })
}

export type Shell = {
  /** Depth, height of the eaves and of the ridge, and how far back the ridge lies. */
  deep: number
  eaves: number
  ridge: number
  back?: number
  rear?: number
  bands: [number, Coat][]
  roof: Coat
  front?: Item[]
  left?: Item[]
  right?: Item[]
  behind?: Item[]
  out?: number
  rise?: number
}
/** A plain house under a ridge along its front. */
export function plainHouse(k: Kit, s: Site, [l, r]: Vec2, h: Shell, paint?: (w: number) => void) {
  const { deep, eaves, ridge, back = deep / 2, rear = eaves, bands, roof, out = 0.22, rise } = h
  side(k, s, [l, 0], [r, 0], { tops: eaves, bands, items: h.front, rise }, paint)
  side(k, s, [r, -deep], [l, -deep], { tops: rear, bands, items: h.behind, rise })
  side(k, s, [l, -deep], [l, 0], { tops: [[0, rear], [deep - back, ridge], [deep, eaves]], bands, items: h.left, rise }) // prettier-ignore
  side(k, s, [r, 0], [r, -deep], { tops: [[0, eaves], [back, ridge], [deep, rear]], bands, items: h.right, rise }) // prettier-ignore
  const over: Vec2 = [0.06, 0.06]
  pitch(k, s, [l, 0], [r, 0], { eaves, run: back, rise: ridge - eaves, out, ends: over, paint: roof, trim: white, gutter }) // prettier-ignore
  pitch(k, s, [r, -deep], [l, -deep], { eaves: rear, run: deep - back, rise: ridge - rear, out, ends: over, paint: roof, trim: white, gutter }) // prettier-ignore
  k.rod(l, ridge + 0.03, -back, r, ridge + 0.03, -back, 0.09, '#6a5f58', 6)
}
export { wall }
