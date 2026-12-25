import type { Vec2 } from '../../geo'
import { masonry, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { archRing, fanlight, flatArch, houseSash, panelledDoor, roundHead } from './jesusLaneHouses'
import { slope } from './wesleyCourt'

// Walls, sashes and slate roofs of 1 to 5 Emmanuel Road. The grey gault lies
// between the tints of 7 to 14 Emmanuel Road and of Parker Street next door.
export const gault = 'stock:#b9bab1',
  rubbed = 'stock:#cbc9bc',
  sooty = 'stock:#96948a',
  sash = '#ece7da',
  sill = 'stone:#e2dccd',
  glass = 'glass:#354153',
  slates = 'slate:#8b8c90',
  leadGrey = 'metal:#8a8d8f',
  gutter = 'metal:#2c2b29',
  redBrick = 'stock:#ab8c7e',
  redDark = 'stock:#95776b',
  /** Large flat roofs. Bare metal would mirror the bright sky. */
  flatRoof = '#666a6a'
export const both = [-1, 1]

export type Light = Opening & {
  columns?: number
  rows?: number
  /** Tint of the flat arch, or false for a plain head. */
  arch?: string | false
  sill?: number
  ledge?: string
}
export const light = (x: number, w: number, low: number, head: number, rest: Partial<Light> = {}): Light => ({
  x,
  w,
  sill: low,
  head,
  depth: 0.11,
  ...rest,
})

/** Brick wall with real openings, and a sash in each light. */
export function brickWall(
  k: Kit,
  w: number,
  base: number,
  h: number,
  lights: Light[] = [],
  { tint = gault, doors = [] as Opening[], head = 0.3 } = {}
) {
  masonry(k, w, base, h, tint, [...lights, ...doors], tint)
  for (const o of lights) {
    houseSash(k, o, { columns: o.columns ?? 3, rows: o.rows ?? 2, glass, trim: sash, sill: o.ledge ?? sill })
    if (o.arch !== false) flatArch(k, o, head, 0.09, o.arch ?? rubbed)
  }
}

/** Dark bricks at the foot of a wall, clear of the doors. */
export function plinth(k: Kit, w: number, base: number, high: number, gaps: [number, number][] = []) {
  let left = -w / 2
  for (const [a, b] of [...gaps, [w / 2, w / 2]]) {
    if (a > left + 0.02) k.box((left + a) / 2, (base + high) / 2, 0, a - left, high - base, 0.07, sooty)
    left = b
  }
}

export type Ridge = { a: Vec2; b: Vec2; y: number }
/**
 * Hipped roof on four corners. The ridge runs from the first edge to the third. An
 * `open` first end runs into the roof of a higher part.
 */
export function hipped(k: Kit, ring: Vec2[], eaves: number, { a, b, y }: Ridge, open = false, tint = slates) {
  const eave = ring.map(([x, z]): Point => [x, eaves, z]),
    [p, q]: Point[] = [
      [a[0], y, a[1]],
      [b[0], y, b[1]],
    ]
  if (!open) slope(k, tint, eave[0], eave[1], p)
  slope(k, tint, eave[1], eave[2], q, p)
  slope(k, tint, eave[2], eave[3], q)
  slope(k, tint, eave[3], eave[0], p, q)
  const roll = (u: Point, v: Point) =>
    k.rod(u[0], u[1] + 0.02, u[2], v[0], v[1] + 0.02, v[2], 0.045, leadGrey, 6)
  roll(p, q)
  if (!open) {
    roll(eave[0], p)
    roll(eave[1], p)
  }
  roll(eave[2], q)
  roll(eave[3], q)
}

/** Six flush panels or four, with a letter plate and a knob. */
export function boards(k: Kit, x: number, floor: number, w: number, h: number, z: number, tint: string) {
  k.box(x, floor + h / 2, z, w, h, 0.05, tint)
  const n = Math.max(3, Math.round(w / 0.16))
  for (let i = 1; i < n; i++)
    k.box(x + (i / n - 0.5) * w, floor + h / 2, z + 0.026, 0.014, h - 0.04, 0.008, '#26241f')
}

/** A gable wall in wall space, level eaves at both ends and the ridge at `peak`. */
export function gable(k: Kit, w: number, eaves: number, ridge: number, peak: number, tint = gault) {
  k.tri([-w / 2, eaves, 0], [w / 2, eaves, 0], [peak, ridge, 0], tint)
}

/** Downpipe on brackets, with a hopper or a plain bend at the top. */
export function pipe(k: Kit, x: number, low: number, high: number, z = 0.09) {
  k.cyl(x, (low + high) / 2, z, 0.042, 0.042, high - low, gutter, 8)
  for (let y = low + 0.4; y < high; y += 1.7) k.box(x, y, z - 0.03, 0.14, 0.06, 0.1, gutter)
  k.box(x, high, z, 0.18, 0.2, 0.15, gutter)
}

/** Slab roof with a lead edge over any simple convex outline. */
export function flatLead(k: Kit, ring: Vec2[], y: number, tint = flatRoof) {
  for (let i = 2; i < ring.length; i++) {
    const [a, b, c] = [ring[0], ring[i - 1], ring[i]].map(([x, z]): Point => [x, y, z])
    slope(k, tint, a, b, c)
  }
}

/** White surround of a round-headed door, with its fanlight and a six-panel leaf. */
export function archedDoor(
  k: Kit,
  o: Opening,
  step: number,
  { leaf, wall, ribs = 0 }: { leaf: string; wall: string; ribs?: number }
) {
  const a = o.w / 2,
    spring = o.head - a
  roundHead(k, o.x, spring, a, a, o.depth, wall, sash)
  archRing(k, o.x, spring, a - 0.01, a - 0.01, 0.2, 0.05, sash)
  archRing(k, o.x, spring, a + 0.19, a + 0.19, 0.012, 0.03, '#b9b5a9')
  for (const s of both) {
    k.box(o.x + s * (a + 0.09), (step + spring) / 2, 0.01, 0.2, spring - step, 0.08, sash)
    k.box(o.x + s * (a - 0.03), (step + spring) / 2, 0.03 - o.depth, 0.06, spring - step, 0.08, sash)
  }
  fanlight(k, o.x, spring, a - 0.03, a - 0.03, 0.02 - o.depth, ribs)
  k.box(o.x, spring, 0.03 - o.depth, o.w, 0.07, 0.08, sash)
  panelledDoor(k, o.x, step, o.w - 0.1, spring - step - 0.03, 0.01 - o.depth, leaf, [
    [0.06, 0.32],
    [0.38, 0.72],
    [0.77, 0.94],
  ])
  k.box(o.x, step / 2 - 0.06, 0.02, o.w + 0.34, step + 0.12, 0.36, 'stone:#a39a8b')
}
