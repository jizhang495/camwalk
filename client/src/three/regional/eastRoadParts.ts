import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import type { Point } from './magdaleneRiver'
import type { Axes } from './quaysidePlan'
import { downpipe } from './quaysideParts'
import { block, box, darkGlass, iron, scanOf, sides, slopes, walling, white, type Light } from './tramYardParts'
import { along } from './wallFrame'

// Shopfronts, fascias, awnings and upper walls of the row from 183 East Road
// round the corner to 44–45 Burleigh Street. Painters work in the frame of a
// wall: X from its left end as seen from outside, Y above the foundation and
// +Z outdoors.
export const paintedBrick = 'paintedStock:#e9e6de',
  slate = 'slates:#6b6e74',
  felt = 'matte:#5b5d5f',
  dim = 'shopWindow:#6d675c',
  leadDark = 'metal:#6d747a'

/** One part of a shopfront, from left to right. */
export type Bay = {
  w: number
  kind?: 'glass' | 'door' | 'panel'
  /** Height of the solid part below the glass. */
  stall?: number
  /** Height of the rail below the top lights. */
  transom?: number
  lights?: number
  /** Top of the frosted glass, with a red and white line along it. */
  frost?: number
  paint?: string
}
export type Front = {
  l: number
  foot: number
  top: number
  paint: string
  bays: Bay[]
  /** Below the glass. */
  stall?: string
  /** Replace the painted backing when a room occupies the shop. */
  glass?: string
  deep?: number
}

/** The opening of a shopfront in a wall, with everything in it. */
export function shopHole(o: Front): Light {
  const w = o.bays.reduce((s, b) => s + b.w, 0),
    deep = o.deep ?? 0.14
  return {
    x: o.l + w / 2,
    sill: o.foot,
    w,
    h: o.top - o.foot,
    deep: deep + 0.05,
    fill: (k) => paintFront(k, o, w, deep),
  }
}
function paintFront(
  k: Kit,
  { l, foot, top, paint, bays, stall: riser = paint, glass = dim }: Front,
  w: number,
  deep: number
) {
  const z = -deep,
    high = top - foot
  k.box(l + w / 2, (foot + top) / 2, z - 0.035, w, high, 0.02, glass)
  k.box(l + w / 2, foot + 0.02, z + 0.06, w, 0.05, 0.16, 'stone:#a8a092')
  let a = l
  for (const bay of bays) {
    const b = a + bay.w,
      x = (a + b) / 2,
      { kind = 'glass', stall = 0.45, transom, lights = 1, frost } = bay,
      own = bay.paint ?? paint
    if (kind === 'panel') k.box(x, (foot + top) / 2, z + 0.05, bay.w, high, 0.13, own)
    else {
      for (const u of [a + 0.03, b - 0.03]) k.box(u, (foot + top) / 2, z + 0.02, 0.06, high, 0.09, own)
      k.box(x, top - 0.035, z + 0.02, bay.w - 0.12, 0.07, 0.09, own)
      if (transom) k.box(x, foot + transom, z + 0.02, bay.w - 0.12, 0.05, 0.08, own)
    }
    if (kind === 'glass') {
      if (stall > 0.05) {
        k.box(x, foot + stall / 2, z + 0.02, bay.w - 0.12, stall, 0.06, riser)
        k.box(x, foot + stall, z + 0.035, bay.w - 0.12, 0.05, 0.11, own)
      }
      for (let i = 1; i < lights; i++)
        k.box(a + (bay.w * i) / lights, (foot + stall + top) / 2, z + 0.02, 0.05, high - stall, 0.07, own)
      if (frost) {
        k.box(x, foot + (stall + frost) / 2, z - 0.014, bay.w - 0.12, frost - stall, 0.012, '#b9bdbc')
        k.box(x, foot + frost + 0.025, z - 0.012, bay.w - 0.12, 0.05, 0.016, '#e8e6e0')
        k.box(x, foot + frost + 0.075, z - 0.012, bay.w - 0.12, 0.05, 0.016, '#b3302f')
      }
    } else if (kind === 'door') {
      const head = Math.min(transom ?? high - 0.07, high - 0.07),
        leaves = bay.w > 1.5 ? 2 : 1,
        each = (bay.w - 0.14) / leaves
      for (let i = 0; i < leaves; i++) {
        const c = x + (i - (leaves - 1) / 2) * each
        for (const s of sides)
          k.box(c + s * (each / 2 - 0.045), foot + head / 2, z + 0.005, 0.08, head - 0.03, 0.055, own)
        k.box(c, foot + 0.17, z + 0.005, each - 0.17, 0.26, 0.05, own)
        k.box(c, foot + head - 0.07, z + 0.005, each - 0.17, 0.1, 0.05, own)
        const hand = leaves > 1 && i === 0 ? 1 : -1
        k.rod(
          c + hand * (each / 2 - 0.05),
          foot + 0.85,
          z + 0.08,
          c + hand * (each / 2 - 0.05),
          foot + 1.35,
          z + 0.08,
          0.016,
          'metal:#c2c4c2',
          6
        )
      }
    }
    a = b
  }
}

/** Sign board over a shop, with a small cornice or a strip of lead. */
export function fascia(
  k: Kit,
  [l, r]: Vec2,
  [low, high]: Vec2,
  paint: string,
  { out = 0.16, cap = leadDark, over = 0.05 }: { out?: number; cap?: string; over?: number } = {}
) {
  k.box((l + r) / 2, (low + high) / 2, out / 2, r - l, high - low, out, paint)
  k.box((l + r) / 2, high + 0.035, (out + over) / 2, r - l + 2 * over, 0.07, out + over, cap)
}

/** Cloth awning on two folding arms, seen from both sides. */
export function awning(
  k: Kit,
  [l, r]: Vec2,
  y: number,
  out: number,
  drop: number,
  cloth: string,
  valance = 0.2
) {
  const at: Point[] = [
    [l, y - drop, out],
    [r, y - drop, out],
    [r, y, 0.16],
    [l, y, 0.16],
  ]
  for (const [a, b, c] of [
    [0, 1, 2],
    [0, 2, 3],
  ]) {
    k.tri(at[a], at[b], at[c], cloth)
    k.tri(at[a], at[c], at[b], cloth)
  }
  k.box((l + r) / 2, y + 0.02, 0.17, r - l + 0.06, 0.13, 0.13, 'enamel:#34383a')
  k.box((l + r) / 2, y - drop - valance / 2, out, r - l, valance, 0.015, cloth)
  for (const u of [l + 0.12, r - 0.12]) k.rod(u, y - 0.32, 0.12, u, y - drop - 0.02, out - 0.03, 0.016, iron, 6)
}

/** Two sashes with the same number of panes across. */
export const sash = (x: number, sill: number, w: number, h: number, more: Partial<Light> = {}): Light => ({
  x,
  sill,
  w,
  h,
  cols: 2,
  rails: [0.5],
  paint: white,
  ledge: 'stone:#cfc9bb',
  ...more,
})

/** Wall between two points of a plan frame, seen from the side where S or D falls away. */
export function wallOn(k: Kit, f: Axes, a: Vec2, b: Vec2, paint: (w: number) => void) {
  along(k, f.map(a), f.map(b), paint)
}

/** Upper walls from one roof to the next, from left to right as seen from outside. */
export function raise(k: Kit, f: Axes, line: Vec2[], [low, high]: Vec2, tint: string, lights: Light[][] = []) {
  line
    .slice(1)
    .forEach((b, i) => wallOn(k, f, line[i], b, (w) => walling(k, box(0, low, w, high), tint, lights[i])))
}

/** Level roof over a ring of a plan frame. */
export function flat(k: Kit, f: Axes, ring: Vec2[], y: number, tint = felt) {
  slopes(k, f, [ring.map(([s, d]): Point => [s, d, y])], tint)
}

/** Chimney stack across the ridge, with an oversailing head and clay pots. */
export function chimney(
  k: Kit,
  f: Axes,
  [s, d]: Vec2,
  [low, top]: Vec2,
  [w, deep]: Vec2,
  brick: string,
  pots = 2
) {
  const [x, z] = f.map([s, d]),
    tint = scanOf(brick)
  k.at(x, 0, z, yawOf(f.map([0, 0]), f.map([1, 0])), () => {
    k.box(0, (low + top) / 2, 0, w, top - low, deep, tint)
    for (const [y, over] of [
      [top - 0.3, 0.06],
      [top - 0.17, 0.12],
    ])
      k.box(0, y, 0, w + over, 0.12, deep + over, tint)
    k.box(0, top + 0.02, 0, w + 0.04, 0.06, deep + 0.04, 'portland:#9c968a')
    for (let i = 0; i < pots; i++)
      k.cyl(0, top + 0.24, (i - (pots - 1) / 2) * 0.42, 0.1, 0.125, 0.42, '#a96f4e', 8)
  })
}

export const pipe = (k: Kit, x: number, low: number, high: number, paint = iron) =>
  downpipe(k, x, low, high, paint, 0.09)

/** Hanging sign across the pavement. The text reads from both directions. */
export function blade(
  k: Kit,
  x: number,
  y: number,
  [w, h]: Vec2,
  from: number,
  board: string,
  rows: { text: string; y: number; h: number; ink: string; w?: number; font?: string; weight?: number }[],
  { bracket = true, back = '#1d2a26' }: { bracket?: boolean; back?: string } = {}
) {
  k.box(x, y, from + w / 2, 0.09, h, w, back)
  for (const s of sides) {
    k.box(x + s * 0.05, y, from + w / 2, 0.012, h - 0.07, w - 0.07, board)
    for (const o of rows)
      k.sign(
        x + s * 0.06,
        y + o.y,
        from + w / 2,
        o.w ?? w - 0.16,
        o.h,
        o.text,
        'transparent',
        o.ink,
        (s * Math.PI) / 2,
        {
          border: false,
          font: o.font ?? 'Arial,sans-serif',
          weight: o.weight ?? 700,
          height: 0.8,
          pixelsPerMetre: 420,
        }
      )
  }
  if (bracket) for (const t of [-0.3, 0.3]) k.box(x, y + t * h, from / 2, 0.04, 0.04, from + 0.02, iron)
}

/** Copper lantern on a short arm. */
export function lantern(k: Kit, x: number, y: number, z = 0.5) {
  const copper = 'metal:#9a6a45'
  k.rod(x, y + 0.42, 0, x, y + 0.42, z, 0.014, copper, 6)
  k.cyl(x, y, z, 0.155, 0.095, 0.4, 'glass:#d9d3bf', 4)
  for (const s of sides)
    for (const t of sides)
      k.rod(x + s * 0.068, y - 0.2, z + t * 0.068, x + s * 0.112, y + 0.2, z + t * 0.112, 0.011, copper, 4)
  k.cyl(x, y - 0.22, z, 0.1, 0.07, 0.05, copper, 4)
  k.cyl(x, y + 0.27, z, 0.05, 0.2, 0.15, copper, 4)
  k.cyl(x, y + 0.38, z, 0.02, 0.05, 0.1, copper, 6)
}

/** Round bulkhead lamp with a dark upper half. */
export function bulkhead(k: Kit, x: number, y: number) {
  k.at(x, y, 0.05, 0, () => {
    k.box(0, -0.06, 0, 0.26, 0.13, 0.08, '#dcdcd2')
    k.box(0, 0.06, 0.01, 0.28, 0.13, 0.11, 'enamel:#26292b')
  })
}

/** Block of cladding in front of a wall, for pilasters and boards. */
export const board = (k: Kit, l: number, r: number, low: number, high: number, out: number, tint: string) =>
  k.box((l + r) / 2, (low + high) / 2, out / 2, r - l, high - low, out, tint)

export { block, darkGlass }
