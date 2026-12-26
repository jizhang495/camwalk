import * as T from 'three'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { lining } from './bridgeLaneParts'
import { plate, type Point } from './magdaleneRiver'
import type { Axes } from './quaysidePlan'
import { outline } from './quaysideParts'
import {
  crest,
  darkGlass,
  glaze,
  gutter,
  iron,
  scanOf,
  sides,
  slopes,
  tinted,
  walling,
  type Light,
} from './tramYardParts'
import { along } from './wallFrame'

// Walls, sashes, doors, roofs and chimneys shared by the houses of John Street and the
// south side of Grafton Street. Painters work in the frame of a wall: X from its left end
// as seen from outside, Y above the foundation and +Z outdoors. Plans are in the frame of
// a front: S along it and D into the building.
export const white = '#ebe8de',
  stone = '#e6e2d5',
  slate = 'slates:#73757b',
  tar = 'matte:#25272a',
  ridgeTile = 'matte:#55555a'

/** Colour of a hex finish, made darker for the sunk parts of joinery. */
const dim = (paint: string, by = 0.8) => {
  const [kind, hex] = paint.includes(':') ? paint.split(':') : ['', paint]
  const c = new T.Color(hex).multiplyScalar(by)
  return (kind && kind + ':') + '#' + c.getHexString()
}

/** A flat piece standing a little out of the wall, with its edges. */
export function raised(k: Kit, ring: Vec2[], out: number, finish: string) {
  tinted(k, finish, (scan) => {
    plate(k, ring, [], scan, out)
    lining(k, ring, 0, out, scan)
  })
}
/** Painted stone over an opening, wider at the top. */
export const wedge = (k: Kit, x: number, y: number, w: number, high = 0.32, paint = stone, flare = 0.13) =>
  raised(
    k,
    [
      [x - w / 2 - 0.02, y],
      [x + w / 2 + 0.02, y],
      [x + w / 2 + flare, y + high],
      [x - w / 2 - flare, y + high],
    ],
    0.022,
    paint
  )

export type Opening = Light & {
  /** Paint on both sides of the opening, in the depth of the wall. */
  reveal?: string
  /** Height of a wedge of painted stone over it. */
  stone?: number
}
/** A sash of two halves, with white sides and a stone sill. */
export const sash = (x: number, foot: number, w: number, h: number, more: Partial<Opening> = {}): Opening => ({
  x,
  sill: foot,
  w,
  h,
  cols: 2,
  rails: [0.5],
  paint: white,
  reveal: stone,
  ledge: stone,
  glass: darkGlass,
  deep: 0.13,
  rim: 0.055,
  ...more,
})

/** A wall cut round its openings, with their paint and stone. */
export function pierced(k: Kit, ring: Vec2[], brick: string, openings: Opening[]) {
  // The sills stand 1 cm above the foot of the openings, clear of the brick there.
  walling(
    k,
    ring,
    brick,
    openings.map((o) => ({ ...o, ledge: false }))
  )
  for (const o of openings) {
    const { x, sill: foot, w, h, arch = 0, reveal, deep = 0.12, ledge } = o
    if (ledge) k.box(x, foot - 0.035, 0.03, w + 0.16, 0.09, 0.16, ledge)
    if (reveal && arch) lining(k, outline({ x, sill: foot + 0.008, w: w - 0.014, h: h - 0.015, arch }), 0.001, -deep, reveal)
    else if (reveal)
      for (const s of sides)
        k.box(x + s * (w / 2 - 0.006), foot + (h - arch) / 2, -deep / 2 + 0.003, 0.012, h - arch, deep, reveal)
    if (o.stone) wedge(k, x, foot + h, w, o.stone)
  }
}

/** Panelled house door in an opening, under a light with a square or a round head. */
export function houseDoor(
  k: Kit,
  o: Light,
  {
    paint,
    light = 0.3,
    frame = white,
    knob = 'metal:#b3935a',
    small = false,
  }: { paint: string; light?: number; frame?: string; knob?: string; small?: boolean }
) {
  const { x, sill: foot, w, h, arch = 0, deep = 0.16 } = o,
    z = -deep,
    top = foot + h - arch,
    leaf = arch ? top - 0.03 : top - light - (light ? 0.05 : 0.03),
    lw = w - 0.14,
    lh = leaf - foot - 0.03,
    y0 = foot + 0.03
  plate(k, outline(o), [], frame, z)
  for (const s of sides) k.box(x + s * (w / 2 - 0.035), (foot + top) / 2, z + 0.03, 0.07, top - foot, 0.06, frame)
  k.box(x, foot + 0.015, z + 0.05, w, 0.03, 0.12, '#aba498')
  k.box(x, y0 + lh / 2, z + 0.018, lw, lh, 0.036, paint)
  // Two long panels over two short ones, sunk between the rails.
  const sunk = dim(paint, 0.78)
  for (const s of sides)
    for (const [a, b] of small
      ? [
          [0.08, 0.3],
          [0.37, 0.62],
          [0.69, 0.93],
        ]
      : [
          [0.09, 0.37],
          [0.46, 0.93],
        ]) {
      const c = x + s * lw * 0.225
      k.box(c, y0 + (lh * (a + b)) / 2, z + 0.037, lw * 0.31, lh * (b - a), 0.008, sunk)
      k.box(c, y0 + (lh * (a + b)) / 2, z + 0.041, lw * 0.31 - 0.07, lh * (b - a) - 0.07, 0.008, paint)
    }
  k.box(x, y0 + lh * 0.415, z + 0.045, 0.24, 0.05, 0.012, knob)
  k.box(x + lw * 0.42, y0 + lh * 0.47, z + 0.06, 0.05, 0.05, 0.05, knob)
  k.box(x, leaf + 0.03, z + 0.035, w - 0.02, 0.06, 0.07, frame)
  if (arch) {
    const r = { x, sill: leaf + 0.07, w: w - 0.14, h: arch - 0.09, arch: arch - 0.1 }
    plate(k, outline(r), [], darkGlass, z + 0.012)
    if (arch > 0.3)
      for (const t of [-0.5, 0.5])
        k.box(x + t * arch * 0.42, leaf + 0.06 + arch * 0.38, z + 0.022, 0.022, arch * 0.7, 0.018, frame, 0, 0, -t * 0.75)
  } else if (light > 0.05) k.box(x, top - light / 2, z + 0.012, w - 0.16, light - 0.06, 0.02, darkGlass)
}
export const door = (
  x: number,
  foot: number,
  w: number,
  h: number,
  paint: string,
  { light, small, frame, ...more }: Partial<Opening> & { light?: number; small?: boolean; frame?: string } = {}
): Opening => ({
  x,
  sill: foot,
  w,
  h,
  deep: 0.18,
  reveal: stone,
  ...more,
  fill: (k, o) => houseDoor(k, o, { paint, light, small, frame }),
})

/** Casements in stone-coloured frames, with a rail and small leaded panes. */
export const leaded = (x: number, foot: number, w: number, h: number, leaves: number, paint = '#cbc7b9'): Opening => ({
  x,
  sill: foot,
  w,
  h,
  leaves,
  rails: [0.6],
  paint,
  ledge: paint,
  deep: 0.1,
  fill(k, o) {
    glaze(k, o)
    const each = (w - 0.12) / leaves,
      z = -0.1 + 0.009
    for (let i = 0; i < leaves; i++) {
      const c = x + (i - (leaves - 1) / 2) * each
      for (const t of [-1 / 6, 1 / 6]) k.box(c + t * each, foot + h / 2, z, 0.01, h - 0.14, 0.006, 'metal:#6f7376')
    }
    for (let j = 1; j < 7; j++) k.box(x, foot + 0.06 + ((h - 0.12) * j) / 7, z, w - 0.14, 0.01, 0.006, 'metal:#6f7376')
  },
})

export type Side = 'front' | 'right' | 'rear' | 'left'
export type Wall = {
  /** Width, the foot of the brickwork and the ground some way before it. */
  w: number
  base: number
  ground: (x: number, out?: number) => number
  /** The whole wall up to the roof. */
  ring: Vec2[]
}
export type Roof = {
  /** Heights at the front wall, the ridge and the rear wall. */
  eaves: number
  ridge: number
  rear?: number
  /** Ridge and rear wall, in metres behind the front. */
  at?: number
  /** Overhang at the eaves and past the end walls. */
  over?: number
  ends?: number
  cover?: string
}
export type Plan = [s0: number, d0: number, s1: number, d1: number]

/** A wall between two points of a plan frame, seen from the side on the right hand of A to B. */
export function wallOn(
  k: Kit,
  site: Feature,
  f: Axes,
  a: Vec2,
  b: Vec2,
  paint: (wall: Omit<Wall, 'ring'>) => void
) {
  const [p, q] = [f.map(a), f.map(b)],
    w = Math.hypot(q[0] - p[0], q[1] - p[1]),
    [u, v] = [(q[0] - p[0]) / w, (q[1] - p[1]) / w],
    level = foundationLevel(site),
    base = k.scope === 'building' ? -0.12 : wallProfile(p, q, level, -0.12).base
  const ground = (x: number, out = 0.35) =>
    k.scope === 'building' ? 0 : walkHeight(p[0] + u * x - v * out, p[1] + v * x + u * out) - level
  along(k, p, q, () => paint({ w, base, ground }))
}

/** Four walls under a gabled roof whose ridge runs along S, or a lean-to that falls away from the front. */
export function house(
  k: Kit,
  site: Feature,
  f: Axes,
  [s0, d0, s1, d1]: Plan,
  roof: Roof,
  paint: (side: Side, wall: Wall) => void
) {
  const { eaves, ridge, rear = eaves, over = 0.2, ends = 0.05, cover = slate } = roof,
    at = roof.at ?? (d0 + d1) / 2
  const corners: [Side, Vec2, Vec2][] = [
    ['front', [s0, d0], [s1, d0]],
    ['right', [s1, d0], [s1, d1]],
    ['rear', [s1, d1], [s0, d1]],
    ['left', [s0, d1], [s0, d0]],
  ]
  for (const [side, a, b] of corners)
    wallOn(k, site, f, a, b, (wall) => {
      const { w, base } = wall
      const top: Vec2[] =
        side === 'front'
          ? [
              [w, eaves],
              [0, eaves],
            ]
          : side === 'rear'
            ? [
                [w, rear],
                [0, rear],
              ]
            : side === 'right'
              ? [
                  [w, rear],
                  [at - d0, ridge],
                  [0, eaves],
                ]
              : [
                  [w, eaves],
                  [w - (at - d0), ridge],
                  [0, rear],
                ]
      paint(side, { ...wall, ring: [[0, base], [w, base], ...top] })
    })
  roofOver(k, f, [s0, d0, s1, d1], { eaves, ridge, rear, at, over, ends, cover })
}

/** Both slopes, a line of mortar along the ends and the tiles on the ridge. */
export function roofOver(
  k: Kit,
  f: Axes,
  [s0, d0, s1, d1]: Plan,
  { eaves, ridge, rear = eaves, at = (d0 + d1) / 2, over = 0.2, ends = 0.05, cover = slate }: Roof
) {
  const front = (ridge - eaves) / (at - d0),
    back = (ridge - rear) / (d1 - at),
    [l, r] = [s0 - ends, s1 + ends]
  const near: Vec2 = [d0 - over, eaves - over * front],
    far: Vec2 = [d1 + over, rear - over * back]
  slopes(
    k,
    f,
    [
      [
        [l, ...near],
        [r, ...near],
        [r, at, ridge],
        [l, at, ridge],
      ],
      [
        [r, ...far],
        [l, ...far],
        [l, at, ridge],
        [r, at, ridge],
      ],
    ],
    cover
  )
  crest(k, f, [l, at, ridge], [r, at, ridge], ridgeTile, 0.075)
  if (ends > 0)
    for (const s of [l, r])
      for (const [d, y] of [near, far]) {
        const a = f.map([s, d]),
          b = f.map([s, at]),
          run = Math.abs(at - d)
        k.at((a[0] + b[0]) / 2, (y + ridge) / 2 - 0.05, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () =>
          k.box(0, 0, 0, Math.hypot(run, ridge - y), 0.07, 0.03, 'matte:#8a867c', 0, 0, Math.atan2(ridge - y, run))
        )
      }
}

/** Gutter along a front from one distance to another, on white or dark boards. */
export function eavesGutter(k: Kit, [l, r]: Vec2, y: number, out = 0.2, paint = iron) {
  k.at(l, 0, 0, 0, () => gutter(k, r - l, y - 0.07, out, paint, 0))
}

/** Chimney with an oversailing head. Pots stand in one or two rows along S. */
export function stack(
  k: Kit,
  f: Axes,
  [s, d]: Vec2,
  [low, top]: Vec2,
  [w, deep]: Vec2,
  brick: string,
  pots: string[] = [],
  rows = 1
) {
  const [x, z] = f.map([s, d]),
    [u, v] = f.map([s + 1, d]),
    tint = scanOf(brick)
  k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
    k.box(0, (low + top) / 2, 0, w, top - low, deep, tint)
    for (const [y, over, h] of [
      [top - 0.42, 0.05, 0.075],
      [top - 0.2, 0.08, 0.075],
      [top - 0.09, 0.15, 0.18],
    ])
      k.box(0, y, 0, w + over, h, deep + over, tint)
    k.box(0, top + 0.02, 0, w - 0.02, 0.06, deep - 0.02, 'portland:#8f897d')
    const each = Math.ceil(pots.length / rows)
    pots.forEach((pot, i) => {
      const a = i % each,
        b = Math.floor(i / each),
        high = 0.42 + ((i * 7) % 3) * 0.09
      const px = (a - (Math.min(each, pots.length) - 1) / 2) * Math.min(0.36, (w - 0.1) / each),
        pz = (b - (rows - 1) / 2) * 0.36
      k.cyl(px, top + 0.04 + high / 2, pz, 0.095, 0.12, high, pot, 8)
      k.cyl(px, top + 0.04 + high, pz, 0.12, 0.12, 0.05, pot, 8)
    })
  })
}
export const redPot = 'matte:#9b4b34',
  buffPot = 'matte:#b9a077'

/** Box of flowers on a window sill. */
export function trough(k: Kit, x: number, y: number, w: number, box: string, flower?: string) {
  k.box(x, y + 0.09, 0.14, w, 0.18, 0.18, box)
  const n = Math.round(w / 0.15)
  for (let i = 0; i < n; i++) {
    const u = x + ((i + 0.5) / n - 0.5) * (w - 0.06),
      t = (i * 5) % 3
    k.ball(u, y + 0.22 + t * 0.03, 0.15 + (t - 1) * 0.03, 0.09, 0.08 + t * 0.015, 0.09, 'foliage:#5f8444')
    if (flower && i % 4 !== 3)
      k.ball(u + 0.03, y + 0.33 + t * 0.025, 0.17 + (t - 1) * 0.04, 0.055, 0.05, 0.055, 'matte:' + flower)
  }
}

/** Points of a plan frame as the corners of a roof plane. */
export const plane = (...ring: Point[]) => ring
export { crest, glaze, gutter, iron, slopes, scanOf, plate, along }
