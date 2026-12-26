import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { terrain, type Kit } from '../kit'
import { nearest, roadWidth, yawOf } from '../streetPlan'
import { panel, sheet, stroke, type Opening, type Point } from '../blocks/botolphMasonry'
import {
  archRing,
  fanlight,
  flatArch,
  houseSash,
  paint,
  panelledDoor,
  pots,
  roundHead,
  shaft,
} from './jesusLaneHouses'
import { along, emmanuelRoadWalls, type WallPart } from './emmanuelRoadPlan'
import { slope } from './wesleyCourt'

// Doors, shutters, roofs and garden walls of the houses at 7 to 19 Emmanuel
// Road. Each house keeps its own table of openings. Tints are matched by eye
// to photographs taken between 2008 and 2023.
export const gault = 'stock:#c1c1b4',
  boundary = 'stock:#c0bba6',
  slates = 'slate:#8b8c90',
  white = 'paintedStock:#ecebe4',
  tar = 'paintedStock:#35353a',
  gutter = 'metal:#2c2b29',
  stone = 'stone:#e2dccd',
  red = '#a05b45',
  buff = '#cdaa7c'
const both = [-1, 1]

/** Hung sash with a flat arch of gauged brick. */
export function sashWindow(
  k: Kit,
  o: Opening,
  {
    columns = 3,
    rows = 2,
    arch,
    high = 0.3,
    splay = 0.12,
    sill = stone,
    trim = paint,
    glass = 'glass:#354153',
  }: {
    columns?: number
    rows?: number
    arch?: string
    high?: number
    splay?: number
    sill?: string
    trim?: string
    glass?: string
  } = {}
) {
  houseSash(k, o, { columns, rows, sill, trim, glass })
  if (arch) flatArch(k, o, high, splay, arch)
}

/** A blind window: a shallow recess in the wall with its own sill. */
export function blindWindow(k: Kit, o: Opening, tint: string, sill: string) {
  panel(k, o.x, (o.sill + o.head) / 2, -o.depth, o.w, o.head - o.sill, tint, 0.95, 0.78)
  k.box(o.x, o.sill - 0.05, 0.04 - o.depth / 2, o.w + 0.16, 0.11, 0.15 + o.depth, sill)
}

type Door = {
  /** Half the width of the opening. */
  a?: number
  spring?: number
  depth?: number
  wall: string
  lining?: string
  /** Finish and width of the arch, and how far it stands off the wall. */
  ring?: string
  wide?: number
  relief?: number
  tint: string
  ribs?: number
  impost?: string
  rows?: [number, number][]
  /** Shadow round the panels. Pale doors need a soft one. */
  groove?: string
}
const sixPanels: [number, number][] = [
  [0.05, 0.3],
  [0.38, 0.7],
  [0.77, 0.94],
]
/** Round-headed door. The wall needs an opening from the ground to the crown. */
export function roundDoor(
  k: Kit,
  x: number,
  floor: number,
  {
    a = 0.47,
    spring = 2.14,
    depth = 0.2,
    wall,
    lining = paint,
    ring,
    wide = 0.22,
    relief = 0.012,
    tint,
    ribs = 0,
    impost,
    rows = sixPanels,
    groove,
  }: Door
) {
  roundHead(k, x, spring, a, a, depth, wall, lining)
  if (ring) archRing(k, x, spring, a, a, wide, relief, ring)
  if (impost) for (const s of both) k.box(x + s * (a + 0.12), spring - 0.04, 0.02, 0.3, 0.13, 0.09, impost)
  fanlight(k, x, spring + 0.03, a - 0.015, a - 0.04, 0.02 - depth, ribs)
  k.box(x, spring - 0.02, 0.04 - depth, 2 * a, 0.09, 0.1, paint)
  for (const s of both)
    k.box(x + s * (a - 0.035), (spring + floor) / 2, 0.03 - depth, 0.07, spring - floor, 0.08, paint)
  panelledDoor(k, x, floor + 0.03, 2 * a - 0.13, spring - 0.09 - floor, -depth, tint, rows, groove)
  k.box(x, floor - 0.03, 0.03 - depth / 2, 2 * a + 0.1, 0.13, depth + 0.22, 'stone:#b3a78f')
}

/** One leaf of an external shutter, louvred or panelled. */
export function shutter(
  k: Kit,
  x: number,
  sill: number,
  head: number,
  w: number,
  tint: string,
  louvred = true
) {
  const y = (sill + head) / 2,
    h = head - sill
  k.box(x, y, 0.03, w - 0.02, h, 0.03, tint)
  for (const s of both) k.box(x + s * (w / 2 - 0.035), y, 0.045, 0.07, h, 0.05, tint)
  for (const v of [sill + 0.05, sill + h * 0.44, head - 0.05]) k.box(x, v, 0.045, w - 0.1, 0.09, 0.05, tint)
  if (!louvred) return
  const n = Math.round(h / 0.105)
  for (let i = 1; i < n; i++) k.box(x, sill + (i * h) / n, 0.048, w - 0.13, 0.055, 0.012, tint, 0.55)
}

/** Dark ghosts left on the bricks where shutters used to fold back. */
export function shutterGhosts(k: Kit, o: Opening, tint: string) {
  for (const s of both)
    panel(k, o.x + s * (o.w / 2 + 0.3), (o.sill + o.head) / 2 + 0.03, 0.003, 0.44, o.head - o.sill + 0.12, tint)
}

/** Boarded eaves with a black gutter along one wall, in the frame of that wall. */
export function eaves(k: Kit, l: number, r: number, y: number, out: number, soffit = '#2f2d2a') {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, y - 0.035, out / 2 - 0.02, w, 0.05, out, soffit)
  k.box(x, y + 0.02, out + 0.03, w, 0.12, 0.12, gutter)
}
export function downpipe(k: Kit, x: number, top: number, foot: number, tint = gutter) {
  k.box(x, (top + foot) / 2, 0.08, 0.085, top - foot, 0.085, tint)
  k.box(x, top - 0.16, 0.09, 0.16, 0.22, 0.13, tint)
  for (let y = foot + 0.5; y < top - 0.5; y += 1.83) k.box(x, y, 0.065, 0.15, 0.05, 0.1, tint)
}
/** Rounded ridge or hip tiles between two points of a roof. */
export function ridge(k: Kit, [x, y, z]: Point, [u, v, w]: Point, tint = 'slate:#77767a', r = 0.085) {
  k.rod(x, y + 0.01, z, u, v + 0.01, w, r, tint, 6)
}
/** Plane roof faces in the frame of the caller. The first edge of each follows the slates. */
export function roofFaces(k: Kit, faces: Point[][], tint = slates) {
  for (const face of faces) slope(k, tint, ...face)
}

/** Chimney across the roof, with its longer side running back from the street. */
export function stack(
  k: Kit,
  x: number,
  z: number,
  size: [w: number, d: number],
  low: number,
  high: number,
  brick: string,
  flues: [tint: string, count: number, tall?: number][]
) {
  const [w, d] = size
  shaft(k, x, z, w, d, low, high, brick)
  const deep = d >= w,
    n = flues.reduce((s, [, count]) => s + count, 0),
    long = (deep ? d : w) - 0.42
  let i = 0
  for (const [tint, count, tall = 0.62] of flues) {
    const row: [number, number][] = []
    for (let j = 0; j < count; j++, i++) {
      const t = n > 1 ? (i / (n - 1) - 0.5) * long : 0
      row.push(deep ? [x, z + t] : [x + t, z])
    }
    pots(k, row, high, tint, tall)
  }
}

/** Upright boards of a shut gate. Each stands a little apart from the next. */
function boards(k: Kit, w: number, h: number, tint: string, back: string) {
  k.box(0, h / 2, -0.02, w, h - 0.06, 0.05, back)
  const n = Math.max(3, Math.round(w / 0.145))
  for (let i = 0; i < n; i++)
    k.box(((i + 0.5) / n - 0.5) * w, h / 2 + 0.02, 0.02, w / n - 0.012, h - 0.04, 0.035, tint)
}

function wallPart(k: Kit, { kind, height: h }: WallPart, w: number, depth: number) {
  const masonry = (tint: string, cap: string, over = 0.05) => {
    k.box(0, h / 2 - 0.12, 0, w, h + 0.16, depth, tint)
    k.box(0, h - 0.04, 0, w + (kind === 'pier' ? over : 0), 0.09, depth + over, cap)
  }
  if (kind === 'gault') masonry(boundary, 'stock:#9d9a8b')
  else if (kind === 'low') masonry('stock:#a29f8f', 'stock:#7f7c70')
  else if (kind === 'white') masonry('paintedStock:#dedcd2', 'paintedStock:#cfccc0')
  else if (kind === 'pier') {
    k.box(0, h / 2 - 0.12, 0, w, h + 0.1, depth + 0.12, boundary)
    k.box(0, h - 0.06, 0, w + 0.07, 0.12, depth + 0.2, 'stock:#9d9a8b')
  } else if (kind === 'blue') {
    for (const s of both)
      k.at((s * w) / 4, 0.06, 0, 0, () => {
        boards(k, w / 2 - 0.05, h - 0.06, 'enamel:#2866b4', 'enamel:#173f74')
        k.box(0, h - 0.07, 0.02, w / 2 - 0.05, 0.08, 0.07, 'enamel:#2866b4')
      })
  } else if (kind === 'green')
    for (const s of both)
      k.at((s * w) / 4, 0.05, 0, 0, () => boards(k, w / 2 - 0.03, h - 0.05, 'enamel:#27402f', 'enamel:#16251c'))
  else if (kind === 'brown') k.at(0, 0.05, 0, 0, () => boards(k, w - 0.03, h - 0.05, '#43352b', '#241c17'))
  else if (kind === 'arch') {
    // Brown garden door in a white timber frame under a pair of thin hoops.
    for (const s of both) k.box(s * (w / 2 - 0.05), h / 2 - 0.06, 0, 0.1, h + 0.06, 0.12, paint)
    k.box(0, h - 0.05, 0, w, 0.09, 0.12, paint)
    k.at(0, 0.05, 0, 0, () => boards(k, w - 0.22, h - 0.2, '#5a4334', '#33251c'))
  }
}

/** The walls and gates that stand beside one house. They follow the pavement. */
export function gardenWalls(k: Kit, host: string) {
  if (k.scope === 'building') return
  for (const { host: owner, a, b, depth, parts } of emmanuelRoadWalls) {
    if (owner !== host) continue
    const yaw = yawOf(a, b)
    terrain(k, () => {
      for (const part of parts) {
        // Cut long walls into the lengths that the ground follows.
        const n =
          part.kind === 'gault' || part.kind === 'low' || part.kind === 'white'
            ? Math.ceil((part.to - part.from) / 2.5)
            : 1
        for (let i = 0; i < n; i++) {
          const w = (part.to - part.from) / n,
            [x, z] = along(a, b, part.from + (i + 0.5) * w)
          k.at(x, 0, z, yaw, () => wallPart(k, part, w, depth))
        }
      }
    })
  }
}

/** Curved hoops over the garden door of No. 14. */
export function hoops(k: Kit, x: number, y: number, w: number, z: number) {
  for (const [r, d] of [
    [w / 2, 0.05],
    [w / 2 - 0.09, -0.05],
  ])
    for (let i = 0; i < 12; i++) {
      const [t, u] = [i, i + 1].map((j) => (j * Math.PI) / 12)
      k.rod(
        x + r * Math.cos(t),
        y + r * 0.72 * Math.sin(t),
        z + d,
        x + r * Math.cos(u),
        y + r * 0.72 * Math.sin(u),
        z + d,
        0.012,
        paint,
        5
      )
    }
}

/** Fan of bricks over a small light at the foot of the wall. */
export function cellarLight(k: Kit, x: number, base: number, brick: string, grille = 'metal:#272722') {
  const o = { x, w: 0.8, sill: base, head: 0.2, depth: 0.1 }
  panel(k, x, (base + 0.2) / 2, 0.004, o.w, 0.2 - base, '#1d1c1b')
  flatArch(k, o, 0.34, 0.24, brick, 0.008)
  for (let i = -3; i <= 3; i++) k.box(x + i * 0.11, (base + 0.2) / 2, 0.012, 0.022, 0.2 - base, 0.02, grille)
}

/** Painted street name on its plate. */
export function streetPlate(k: Kit, x: number, y: number, w: number, name: string, z = 0.02) {
  k.box(x, y, z, w, 0.17, 0.02, '#d8d4c8')
  k.sign(x, y, z + 0.012, w - 0.02, 0.15, name, '#e6e2d6', '#23221f', 0, {
    font: 'Georgia,serif',
    height: 0.62,
    smallCaps: true,
    border: true,
    pixelsPerMetre: 420,
  })
}

/** Tall stair window with a low curved head and small panes. */
export function stairWindow(k: Kit, o: Opening, rise: number, wall: string, sill: string) {
  const { x, w, sill: low, head, depth } = o,
    spring = head - rise,
    z = -depth
  roundHead(k, x, spring, w / 2, rise, depth, wall, wall)
  panel(k, x, (low + head) / 2, z, w, head - low, 'glass:#4b5963', 1, 0.7)
  for (const s of both)
    k.box(x + s * (w / 2 - 0.04), (low + spring) / 2, z + 0.04, 0.08, spring - low, 0.08, paint)
  k.box(x, low + 0.04, z + 0.04, w, 0.09, 0.08, paint)
  // The curved head of the frame.
  const at = (t: number, r: number): Vec2 => [x + (w / 2 - r) * Math.cos(t), spring + (rise - r) * Math.sin(t)]
  for (let i = 0; i < 12; i++) {
    const [p, q] = [at((i * Math.PI) / 12, 0.04), at(((i + 1) * Math.PI) / 12, 0.04)]
    stroke(k, q[0], q[1], p[0], p[1], z + 0.05, 0.09, paint)
  }
  const n = Math.round(w / 0.36)
  for (let i = 1; i < n; i++) {
    const u = (i / n - 0.5) * w,
      top = spring + rise * Math.sqrt(1 - ((2 * u) / w) ** 2)
    const wide = i === Math.round(n / 3) || i === n - Math.round(n / 3) ? 0.06 : 0.026
    panel(k, x + u, (low + top) / 2, z + 0.025, wide, top - low, paint)
  }
  const m = Math.round((spring - low) / 0.42)
  for (let j = 1; j <= m; j++)
    panel(k, x, low + (j * (spring - low)) / m, z + 0.023, w - 0.1, j === m ? 0.05 : 0.026, paint)
  k.box(x, low - 0.05, 0.03 - depth / 2, w + 0.2, 0.11, 0.16 + depth, sill)
}

/** Upright wall with a sloping top, in the frame of the caller. */
export function raked(
  k: Kit,
  l: number,
  r: number,
  base: number,
  left: number,
  right: number,
  tint: string,
  z = 0
) {
  sheet(k, [l, base, z], [r, base, z], [r, right, z], [l, left, z], tint)
}

const pavements = new Set(['w3986762', 'w22117876', 'w3986851', 'w147495415', 'w147495433'])
let streets: Feature[] | undefined
/** Flags from a wall to the nearest kerb. The real pavement runs up to these
 * houses. The street draws its own footway just above the outer part, and these
 * flags show where it stops short of a corner. `ends` carries them past the two
 * ends of the wall. */
export function pavedFoot(k: Kit, a: Vec2, b: Vec2, ends: [number, number] = [0, 0]) {
  if (k.scope === 'building') return
  const kerbs = (streets ??= region.roads.filter((f) => pavements.has(f.id)))
  const run = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / run, (b[1] - a[1]) / run]
  const gap = (f: Feature, x: number, z: number) =>
    Math.min(...f.points.slice(1).map((q, i) => Math.sqrt(nearest(x, z, f.points[i], q)))) - roadWidth(f) / 2
  const from = -ends[0],
    long = run + ends[0] + ends[1],
    n = Math.ceil(long / 1.1)
  const row = Array.from({ length: n + 1 }, (_, i) => {
    const s = from + (i / n) * long,
      [x, z] = [a[0] + u * s, a[1] + v * s]
    let d = 0
    while (d < 6 && kerbs.every((f) => gap(f, x - v * d, z + u * d) > 0.06)) d += 0.06
    // Start a little inside, under the foot of a gate.
    return { x: x + 0.12 * v, z: z - 0.12 * u, d: d < 6 && d ? d + 0.12 : 0 }
  })
  terrain(k, () => {
    for (let i = 1; i <= n; i++) {
      const [p, q] = [row[i - 1], row[i]]
      if (!p.d || !q.d) continue
      const c: Point = [q.x - v * q.d, -0.041, q.z + u * q.d]
      k.tri([p.x, -0.041, p.z], [p.x - v * p.d, -0.041, p.z + u * p.d], c, 'pavement:#cbc5b9')
      k.tri([p.x, -0.041, p.z], c, [q.x, -0.041, q.z], 'pavement:#cbc5b9')
    }
  })
}
