import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import { opening, panel, sheet, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { archRing, fanlight, flatArch, houseSash, roundHead } from './jesusLaneHouses'
import { both, brick, door, wall } from './parkerParts'

// Walls, windows and signs shared by the public houses and houses of Prospect Row, Eden Street
// and the south end of City Road. Tints are matched by eye to photographs of 2017 to 2025.
export const coat = 'paintedStock:#eeece6',
  gault = 'stock:#b3bdc0',
  pale = 'stock:#dedbc4',
  slates = 'slate:#8b8c90',
  tiles = 'slate:#6d6b69',
  chalk = '#efece4',
  iron = 'metal:#1f2122',
  black = '#24262a',
  lead = 'matte:#5f6163',
  red = '#a8523c',
  buff = '#c9ab7c',
  dim = 'glass:#39434b'

export type Light = {
  x: number
  w: number
  sill: number
  head: number
  cols?: number
  rows?: number
  /** Painted wedge over the head. */
  cap?: string
  /** Rise of a segmental head, or `round` for half a circle. */
  rise?: number | 'round'
  trim?: string
  ledge?: string
  glass?: string
  /** Frosted or curtained lower part, as a share of the height. */
  frost?: number
  depth?: number
}
export type Entry = {
  x: number
  w: number
  floor: number
  head: number
  tint: string
  light?: number
  cap?: string
  bars?: number
  /** Half a circle over the door, with a painted ring round it. */
  round?: boolean
}
type Cut = Opening & { light?: Light; entry?: Entry }

/** One window in an opening of the wall. */
export function pane(k: Kit, o: Opening, v: Light, brickwork: string) {
  const { cols = 3, rows = 2, trim = chalk, ledge = trim, glass = dim } = v
  if (v.rise) {
    const a = o.w / 2,
      b = v.rise === 'round' ? a : v.rise
    roundHead(k, o.x, o.head - b, a, b, o.depth, brickwork, trim)
  }
  houseSash(k, o, { columns: cols, rows, trim, sill: ledge, glass })
  if (v.frost) {
    const h = (o.head - o.sill) * v.frost
    panel(k, o.x, o.sill + 0.05 + h / 2, 0.052 - o.depth, o.w - 0.16, h, '#b9c2bd', 0.95, 0.85)
  }
  if (v.cap) flatArch(k, o, 0.27, 0.14, v.cap, 0.008)
}

/** A wall with its windows and doors, all measured from its left end. */
export function face(
  k: Kit,
  a: Vec2,
  b: Vec2,
  base: number,
  top: number,
  tint: string,
  lights: Light[] = [],
  entries: Entry[] = []
) {
  const holes: Cut[] = [
    ...lights.map((light) => ({
      ...opening(light.x, light.w, light.sill, light.head, light.depth ?? 0.13),
      light,
    })),
    ...entries.map((entry) => ({ ...opening(entry.x, entry.w, entry.floor, entry.head, 0.16), entry })),
  ]
  brick(
    k,
    a,
    b,
    base,
    top,
    tint,
    holes,
    (cut) => {
      const { light, entry, ...o } = cut as Cut
      if (light) pane(k, o, light, tint)
      if (!entry) return
      if (entry.round) {
        const a = o.w / 2,
          spring = o.head - a
        roundHead(k, o.x, spring, a, a, o.depth, tint, chalk)
        archRing(k, o.x, spring, a, a, 0.2, 0.012, chalk)
        fanlight(k, o.x, spring + 0.02, a - 0.02, a - 0.04, 0.03 - o.depth, 3)
        door(k, { ...o, head: spring + 0.03 }, entry.tint, { light: 0.02, bars: 1, frame: chalk })
      } else door(k, o, entry.tint, { light: entry.light ?? 0.3, bars: entry.bars ?? 1, frame: chalk })
      if (entry.cap) flatArch(k, o, 0.27, 0.14, entry.cap, 0.008)
      k.box(o.x, o.sill - 0.06, 0.05, o.w + 0.16, 0.14, 0.3, 'stone:#b3a78f')
    },
    chalk
  )
}

/** Round-headed window: a sash with a fixed half circle over it. */
export function arched(
  k: Kit,
  { x, w, sill, head, depth }: Opening,
  brickwork: string,
  { trim = chalk, ring = 0, frost = 0, glass = dim } = {}
) {
  const a = w / 2,
    spring = head - a,
    z = 0.03 - depth
  roundHead(k, x, spring, a, a, depth, brickwork, trim)
  if (ring) archRing(k, x, spring, a, a, ring, 0.012, trim)
  fanlight(k, x, spring, a - 0.01, a - 0.02, z, 0, glass === dim ? undefined : glass)
  panel(k, x, (sill + spring) / 2, z, w, spring - sill, glass, 1, 0.85)
  if (frost) panel(k, x, sill + 0.06 + frost / 2, z + 0.01, w - 0.1, frost, '#b9c2bd', 0.95, 0.88)
  for (const s of both) k.box(x + s * (a - 0.045), (sill + spring) / 2, z + 0.02, 0.09, spring - sill, 0.07, trim)
  for (const y of [sill + 0.05, sill + (head - sill) * 0.5]) k.box(x, y, z + 0.025, w - 0.1, 0.09, 0.08, trim)
}

/** Lettering without a board. */
export function letters(
  k: Kit,
  x: number,
  y: number,
  z: number,
  [w, h]: Vec2,
  text: string,
  ink: string,
  { font = 'Arial,sans-serif', raised = false, weight = 700, height = 0.78 } = {}
) {
  k.sign(x, y, z, w, h, text, 'transparent', ink, 0, {
    font,
    height,
    weight,
    raised,
    border: false,
    pixelsPerMetre: 260,
  })
}

/** A flat lid over any outline. */
export function lid(k: Kit, line: Vec2[], y: number, tint = lead) {
  for (const face of ShapeUtils.triangulateShape(
    line.map(([x, z]) => new Vector2(x, z)),
    []
  )) {
    const [a, b, c] = face.map((i): Point => [line[i][0], y, line[i][1]])
    // The outlines run either way round, but every lid faces the sky.
    if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0) k.tri(a, b, c, tint)
    else k.tri(a, c, b, tint)
  }
}

/** Coping along the top of a wall. */
export function coping(k: Kit, a: Vec2, b: Vec2, y: number, tint: string, wide = 0.3, high = 0.09) {
  wall(k, a, b, (w) => k.box(0, y + high / 2, 0.05 - wide / 2, w + 0.06, high, wide, tint))
}

/** Dark strip of paint along the foot of a wall. */
export function plinth(k: Kit, a: Vec2, b: Vec2, low: number, high: number, tint: string) {
  wall(k, a, b, (w) => k.box(0, (low + high) / 2, 0.004, w + 0.02, high - low, 0.022, tint))
}

/** Face of a wall between two points under a sloping top. */
export function raked(k: Kit, x: number, u: number, low: number, y: number, v: number, z: number, tint: string) {
  sheet(k, [x, low, z], [u, low, z], [u, v, z], [x, y, z], tint)
}

/** Black lantern on a bracket, with six panes. */
export function lamp(k: Kit, x: number, y: number, out = 0.32) {
  k.box(x, y + 0.32, out / 2, 0.03, 0.03, out, iron)
  k.box(x, y + 0.18, 0.02, 0.05, 0.36, 0.03, iron)
  k.rod(x, y + 0.05, 0.02, x, y + 0.3, out * 0.7, 0.012, iron, 4)
  k.cyl(x, y, out, 0.15, 0.09, 0.32, '#dcd9c4', 6)
  k.cyl(x, y + 0.22, out, 0.03, 0.19, 0.14, iron, 6)
  k.cyl(x, y + 0.31, out, 0.02, 0.04, 0.06, iron, 6)
  k.cyl(x, y - 0.18, out, 0.09, 0.04, 0.05, iron, 6)
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + Math.PI / 6
    k.rod(
      x + 0.092 * Math.cos(a),
      y - 0.16,
      out + 0.092 * Math.sin(a),
      x + 0.153 * Math.cos(a),
      y + 0.16,
      out + 0.153 * Math.sin(a),
      0.009,
      iron,
      4
    )
  }
}

/** Swan-necked lamp over a sign. */
export function neck(k: Kit, x: number, y: number, tint = iron, out = 0.5) {
  k.rod(x, y, 0.02, x, y + 0.2, out * 0.45, 0.014, tint, 5)
  k.rod(x, y + 0.2, out * 0.45, x, y + 0.08, out, 0.014, tint, 5)
  k.cyl(x, y + 0.03, out, 0.03, 0.13, 0.13, tint, 8)
}

/** Table with two fixed benches, along local X. */
export function table(k: Kit, wood = 'matte:#6b5a49') {
  const w = 1.7
  for (let i = 0; i < 5; i++) k.box(0, 0.74, (i - 2) * 0.145, w, 0.04, 0.13, wood)
  for (const s of both) {
    for (const d of [-0.07, 0.07]) k.box(0, 0.44, s * 0.62 + d, w, 0.04, 0.12, wood)
    const x = s * (w / 2 - 0.25)
    k.box(x, 0.4, 0, 0.05, 0.09, 1.36, wood)
    k.box(x, 0.68, 0, 0.05, 0.08, 0.66, wood)
    for (const t of both) k.rod(x, 0.7, t * 0.2, x, -0.03, t * 0.52, 0.036, wood, 4)
  }
}
