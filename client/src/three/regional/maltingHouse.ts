import type { Feature, Vec2 } from '../../geo'
import { elevation, masonry, opening, type Opening, type Point } from '../blocks/botolphMasonry'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import {
  bowAxis,
  gable,
  gableKerbOut,
  gableKerbs,
  gableShrubs,
  gardenDoor,
  gardenWall,
  gardenWallHigh,
  gardenWallThick,
  onGable,
  porchColumnOut,
  porchColumns,
} from './maltingPlan'

// The Malting House and the Old Oast House, Malting Lane. A late 18th-century
// malt-house and kiln, made into a house in 1902-09 by Smith and Brewer.
// https://britishlistedbuildings.co.uk/101126149-the-malting-house-cambridge
// Views used for the elevations, all CC BY-SA 2.0 on Geograph:
// 5396672 and 5396671 (17 February 2017), 6144974 (28 February 2017),
// 5563024 (5 October 2017), 5525588 (20 May 2017), 783063 (14 April 2008),
// 2203444 (20 December 2010) and 6721782 (3 January 2021).
// Roof levels follow the 1 m laser survey. The garden side is an estimate.
const gault = 'stock:#cbd0c4',
  worn = 'stock:#d3ae9b',
  garden = 'stock:#dcd6bc',
  coping = 'stock:#a8a89c',
  dark = 'stock:#a4a69c',
  tiles = 'slate:#b6aa90',
  pebbledash = 'plaster:#c8a878',
  stone = 'portland:#d9d2c2',
  white = '#f2f0e8',
  glass = 'glass:#354153',
  lead = 'metal:#8d9497',
  iron = 'enamel:#1f2424',
  green = 'enamel:#1d5138',
  stack = 'stock:#f6d8bd',
  terracotta = 'matte:#c4794f'

const minus = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: Point, b: Point): Point => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
const unit = (a: Point): Point => {
  const l = Math.hypot(...a)
  return [a[0] / l, a[1] / l, a[2] / l]
}

/** A flat convex face. The first edge is its foot, so courses run along it. */
export function flat(k: Kit, ring: Point[], tint: string, out: Point, v0 = 0) {
  const e = unit(minus(ring[1], ring[0]))
  const last = minus(ring[ring.length - 1], ring[0])
  const up = unit(last.map((v, i) => v - e[i] * dot(last, e)) as Point)
  const uv = (p: Point): [number, number] => {
    const d = minus(p, ring[0])
    return [dot(d, e), v0 + dot(d, up)]
  }
  for (let i = 2; i < ring.length; i++) {
    const [a, b, c] = [ring[0], ring[i - 1], ring[i]]
    const n = cross(minus(b, a), minus(c, a))
    if (Math.hypot(...n) < 1e-5) continue
    if (dot(n, out) > 0) k.tri(a, b, c, tint, [uv(a), uv(b), uv(c)])
    else k.tri(a, c, b, tint, [uv(a), uv(c), uv(b)])
  }
}

type Glazing = { cols: number; rows: number; posts?: number; sash?: boolean; frame?: number }
/** White joinery just inside an opening. Posts split a casement into lights. */
export function joinery(k: Kit, o: Opening, { cols, rows, posts = 0, sash = false, frame = 0.085 }: Glazing) {
  const { x, w, sill, head, depth } = o,
    h = head - sill,
    y = (sill + head) / 2,
    z = -depth
  // The pane ends inside its frame, so that no two faces share a plane.
  k.box(x, y, z + 0.0145, w - 0.02, h - 0.02, 0.019, glass)
  for (const s of [-1, 1]) {
    k.box(x + (s * (w - frame)) / 2, y, z + 0.055, frame, h, 0.11, white)
    k.box(x, y + (s * (h - frame)) / 2, z + 0.053, w - 2 * frame, frame, 0.106, white)
  }
  const inner = w - 2 * frame,
    tall = h - 2 * frame
  for (let i = 1; i < cols; i++) {
    const post = posts && i % (cols / (posts + 1)) === 0
    k.box(x + (i / cols - 0.5) * inner, y, z + 0.034, post ? 0.075 : 0.022, tall, post ? 0.07 : 0.03, white)
  }
  for (let j = 1; j < rows; j++) {
    const rail = sash && j === rows / 2
    k.box(x, y + (j / rows - 0.5) * tall, z + 0.036, inner, rail ? 0.05 : 0.022, rail ? 0.06 : 0.032, white)
  }
}
/** Bricks on edge over an opening, and its white sill. */
export function dressings(k: Kit, o: Opening, tint = dark, sill = true) {
  k.box(o.x, o.head + 0.11, -0.03, o.w + 0.22, 0.22, 0.072, tint)
  if (sill) k.box(o.x, o.sill - 0.035, 0.02 - o.depth / 2, o.w + 0.1, 0.07, o.depth + 0.12, white)
}
/** The white head of a low window is cut to a flat arch by the brickwork. */
export function segment(k: Kit, o: Opening, tint: string) {
  const rise = 0.11,
    n = 6
  const at = (i: number): Point => {
    const t = i / n - 0.5
    return [o.x + t * o.w, o.head - rise * 4 * t * t, 0.004]
  }
  for (let i = 0; i < n; i++) {
    const a = at(i),
      b = at(i + 1)
    flat(k, [a, b, [b[0], o.head + 0.01, 0.004], [a[0], o.head + 0.01, 0.004]], tint, [0, 0, 1])
    k.box(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2 + 0.1,
      -0.02,
      o.w / n + 0.02,
      0.2,
      0.056,
      dark,
      0,
      0,
      Math.atan2(b[1] - a[1], b[0] - a[0])
    )
  }
}

function chimney(k: Kit, x: number, z: number, w: number, d: number, base: number, top: number, pots: number) {
  const body = top - 0.95
  k.box(x, (base + body) / 2, z, w, body - base, d, stack)
  k.box(x, body - 0.52, z, w + 0.07, 0.09, d + 0.07, stack)
  k.box(x, body + 0.05, z, w + 0.1, 0.1, d + 0.1, stack)
  k.box(x, body + 0.16, z, w + 0.18, 0.12, d + 0.18, stack)
  k.box(x, body + 0.27, z, w + 0.06, 0.1, d + 0.06, 'stone:#a39a88')
  for (let i = 0; i < pots; i++) {
    const px = x + (i % 2 ? 0.24 : -0.24) * (w / 1.1),
      pz = z + ((Math.floor(i / 2) + 0.5) / Math.ceil(pots / 2) - 0.5) * (d - 0.14)
    k.cyl(px, body + 0.6, pz, 0.115, 0.15, 0.62, terracotta, 8)
    k.cyl(px, body + 0.9, pz, 0.145, 0.145, 0.07, terracotta, 8)
  }
}

// Half of the mansard, from the eaves to the ridge: distance from the axis and height.
type Profile = [out: number, y: number][]
const eave: [number, number] = [5.38, 4.96]
const swept: Profile = [eave, [4.9, 5.24], [4.36, 5.86], [3.92, 6.55], [3.55, 7.25], [3.22, 8], [0, 10.5]]
// Behind the kiln the lower slope lies farther in.
const inner: Profile = [
  [5.38, 4.96],
  [4.9, 5.28],
  [4.3, 5.92],
  [3.86, 6.6],
  [3.48, 7.3],
  [3.22, 8],
  [0, 10.5],
]
const depth = 19.8
// The two long walls are not quite square with the gable.
const north = (z: number) => (-0.2 * z) / -depth
const south = (z: number) => (-0.31 * z) / -depth
const side = (s: number, out: number, y: number, z: number): Point => [
  s * out + (s > 0 ? north(z) : south(z)) * Math.min(1, out / 4.95),
  y,
  z,
]

function slopes(k: Kit, s: number, profile: Profile, from: number, to: number) {
  let v = 0
  for (let i = 1; i < profile.length; i++) {
    const [o, y] = profile[i - 1],
      [p, q] = profile[i]
    const ring = [side(s, o, y, from), side(s, o, y, to), side(s, p, q, to), side(s, p, q, from)]
    flat(k, ring, tiles, [s, 0.6, 0], v)
    v += Math.hypot(p - o, q - y)
  }
}

/** Gable masonry inside the roof line, from the eaves to the break and above it. */
function gableHead(k: Kit, z: number, out: number, left: Profile, right: Profile, foot: number, upper: string) {
  const face: Point = [0, 0, out]
  const l = left.map(([o, y]) => side(-1, o, y - 0.05, z)),
    r = right.map(([o, y]) => side(1, o, y - 0.05, z))
  const wide = [side(-1, 4.95, 0, z)[0], side(1, 4.95, 0, z)[0]]
  flat(
    k,
    [
      [wide[0], foot, z],
      [wide[1], foot, z],
      [wide[1], l[1][1], z],
      [wide[0], l[1][1], z],
    ],
    gault,
    face,
    foot
  )
  for (let i = 1; i < 5; i++) {
    const a = i === 1 ? ([wide[0], l[1][1], z] as Point) : l[i],
      b = i === 1 ? ([wide[1], l[1][1], z] as Point) : r[i]
    const c: Point = [r[i + 1][0], l[i + 1][1], z]
    flat(k, [[a[0], l[i][1], z], [b[0], l[i][1], z], c, l[i + 1]], gault, face, l[i][1])
  }
  flat(k, [l[5], [r[5][0], l[5][1], z], [0, l[6][1], z]], upper, face, l[5][1])
}

function oval(k: Kit, x: number, y: number) {
  const n = 20,
    a = 0.37,
    b = 0.46
  const on = (i: number, f: number, z: number): Point => {
    const t = (i / n) * 2 * Math.PI
    return [x + Math.cos(t) * (a + f), y + Math.sin(t) * (b + f), z]
  }
  for (let i = 0; i < n; i++) {
    flat(k, [on(i, 0, 0.03), on(i + 1, 0, 0.03), [x, y, 0.03]], glass, [0, 0, 1])
    // White frame, then the ring of dark bricks on edge.
    flat(
      k,
      [on(i, -0.05, 0.06), on(i + 1, -0.05, 0.06), on(i + 1, 0.02, 0.06), on(i, 0.02, 0.06)],
      white,
      [0, 0, 1]
    )
    flat(
      k,
      [on(i, 0.02, 0.05), on(i + 1, 0.02, 0.05), on(i + 1, 0.17, 0.05), on(i, 0.17, 0.05)],
      dark,
      [0, 0, 1]
    )
    flat(k, [on(i, 0.17, 0), on(i + 1, 0.17, 0), on(i + 1, 0.17, 0.05), on(i, 0.17, 0.05)], dark, [
      Math.cos(((i + 0.5) / n) * 2 * Math.PI),
      Math.sin(((i + 0.5) / n) * 2 * Math.PI),
      0,
    ])
  }
  for (const [u, v, w, h] of [
    [0, b + 0.14, 0.2, 0.32],
    [0, -b - 0.14, 0.2, 0.32],
    [a + 0.14, 0, 0.32, 0.2],
    [-a - 0.14, 0, 0.32, 0.2],
  ])
    k.box(x + u, y + v, 0.04, w, h, 0.09, stone)
  // Crossed lattice bars, cut to the oval.
  for (const s of [-1, 1])
    for (const c of [-0.2, 0.05, 0.3]) {
      // y = s·x + c' on the ellipse
      const d = c - 0.05,
        A = 1 / (a * a) + 1 / (b * b),
        B = (2 * s * d) / (b * b),
        C = (d * d) / (b * b) - 1
      const root = Math.sqrt(B * B - 4 * A * C)
      const p = (-B - root) / (2 * A),
        q = (-B + root) / (2 * A)
      k.rod(x + p, y + s * p + d, 0.04, x + q, y + s * q + d, 0.04, 0.013, white, 4)
    }
}

const bowFront = 1.1,
  bowHalf = 2.3,
  bowDeep = 1.1
/** Three faces from left to right, in the wall space of the gable. */
const bow: [Vec2, Vec2][] = [
  [
    [bowAxis - bowHalf, 0],
    [bowAxis - bowFront, bowDeep],
  ],
  [
    [bowAxis - bowFront, bowDeep],
    [bowAxis + bowFront, bowDeep],
  ],
  [
    [bowAxis + bowFront, bowDeep],
    [bowAxis + bowHalf, 0],
  ],
]

function entrance(k: Kit, ground: number) {
  const foot = 2.74 + ground,
    top = 7.86
  bow.forEach(([a, b], i) => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yaw, () => {
      const wide = i === 1 ? 1.36 : 0.98
      const holes = [opening(0, wide, 3.1, 4.86, 0.09), opening(0, wide, 5.88, 7.44, 0.09)]
      masonry(k, w, foot, top, gault, holes, white)
      for (const o of holes) {
        joinery(k, o, { cols: i === 1 ? 4 : 3, rows: 4, sash: true, frame: 0.1 })
        dressings(k, o)
      }
      // Brick cornice in two steps under the lead of the bow.
      k.box(0, top - 0.16, 0, w + 0.06, 0.09, 0.1, dark)
      k.box(0, top - 0.04, 0.02, w + 0.1, 0.12, 0.16, dark)
      // The stone beam of the porch.
      k.box(0, foot - 0.2, -0.1, w + 0.08, 0.4, 0.34, stone)
      k.box(0, foot + 0.02, -0.08, w + 0.12, 0.07, 0.4, stone)
      if (i === 1)
        k.sign(0, foot - 0.17, 0.074, 1.4, 0.16, 'THE MALTING HOUSE', 'transparent', '#5f5a50', 0, {
          border: false,
          weight: 500,
          height: 0.7,
          tracking: 0.08,
          pixelsPerMetre: 700,
        })
    })
  })
  const line: Point[] = [bow[0][0], bow[1][0], bow[1][1], bow[2][1]].map(([x, z]) => [x, top + 0.03, z])
  flat(k, line, lead, [0, 1, 0])
  flat(
    k,
    line.map(([x, , z]): Point => [x, foot - 0.4, z]),
    stone,
    [0, -1, 0]
  )
  // Two squat round columns on square bases.
  for (const x of porchColumns) {
    const cap = foot - 0.4
    k.box(x, ground + 0.12, porchColumnOut - 0.02, 0.4, 0.46, 0.4, stone)
    k.cyl(
      x,
      (ground + 0.35 + cap - 0.1) / 2,
      porchColumnOut - 0.02,
      0.145,
      0.18,
      cap - ground - 0.45,
      stone,
      16
    )
    k.cyl(x, cap - 0.12, porchColumnOut - 0.02, 0.18, 0.15, 0.07, stone, 16)
    k.box(x, cap - 0.045, porchColumnOut - 0.02, 0.38, 0.09, 0.38, stone)
  }
  // Lantern under the beam.
  k.rod(bowAxis, foot - 0.4, 0.62, bowAxis, foot - 0.5, 0.62, 0.012, iron, 5)
  k.cyl(bowAxis, foot - 0.53, 0.62, 0.05, 0.13, 0.07, iron, 6)
  k.cyl(bowAxis, foot - 0.66, 0.62, 0.115, 0.075, 0.19, 'glass:#cfc6a4', 6)
  k.cyl(bowAxis, foot - 0.77, 0.62, 0.08, 0.03, 0.05, iron, 6)
}

function plankDoor(k: Kit, x: number, base: number, w: number, h: number, z: number) {
  k.box(x, base + h / 2, z, w, h, 0.05, green)
  for (let i = 1; i < 6; i++)
    k.box(x + (i / 6 - 0.5) * w, base + h / 2, z + 0.027, 0.012, h, 0.008, 'enamel:#143a28')
  k.ball(x - w * 0.38, base + 1.02, z + 0.05, 0.03, 0.03, 0.03, 'metal:#a58c52')
}

function eastFront(k: Kit, site: Feature) {
  const level = foundationLevel(site)
  elevation(k, site, ...gable, (w, base, grade) => {
    const ground = grade(bowAxis)
    const door = opening(bowAxis, 1.06, ground + 0.06, ground + 2.24, 0.14)
    const lights = [-1.5, 1.5].map((x) => opening(bowAxis + x, 1.06, ground + 1.17, ground + 2.24, 0.07))
    masonry(k, w, base, 4.7, gault, [door, ...lights], white)
    for (const o of lights) joinery(k, o, { cols: 4, rows: 3, posts: 1 })
    k.box(bowAxis, ground - 0.012, 0.1, 1.2, 0.16, 0.5, stone)
    k.box(bowAxis, ground + 2.2, 0.0, 1.32, 0.13, 0.12, white)
    for (const s of [-1, 1]) k.box(bowAxis + s * 0.6, ground + 1.12, 0.0, 0.13, 2.12, 0.12, white)
    // Flags between the columns, level with the pavement.
    if (k.scope === 'district') {
      const top = Math.max(ground, walkHeight(...onGable(bowAxis, 1.5)) - level) + 0.012
      k.box(bowAxis, top - 0.15, 0.72, 2.7, 0.3, 1.44, 'flags:#c3b9aa')
    }
    plankDoor(k, bowAxis, ground + 0.06, 1.06, 2.1, -0.1)
    entrance(k, ground)
    gableHead(k, 0, 1, swept, swept, 4.7, pebbledash)
    oval(k, 0.02, 8.94)
    // Stepped brick kneelers carry the swept eaves at both corners.
    for (const s of [-1, 1])
      for (let i = 0; i < 6; i++)
        k.box(s * (4.95 + i * 0.03), 4.48 + i * 0.076, -0.17, 0.1 + i * 0.06, 0.077, 0.36, gault)
    // Verge tiles along the sweep, a white joint under the pebbledash edge.
    for (const s of [-1, 1])
      for (let i = 1; i < swept.length; i++) {
        const [o, y] = swept[i - 1],
          [p, q] = swept[i]
        k.box(
          (s * (o + p)) / 2,
          (y + q) / 2 - 0.02,
          0.03,
          Math.hypot(o - p, y - q) + 0.03,
          0.085,
          0.12,
          i === 6 ? 'slate:#9c8f76' : 'stone:#b7ad97',
          0,
          0,
          Math.atan2(q - y, s * (p - o))
        )
      }
    // Rainwater head and downpipe left of the bow.
    k.box(-2.62, 7.62, 0.13, 0.34, 0.24, 0.24, iron)
    k.box(-2.86, 7.75, 0.1, 0.5, 0.09, 0.12, iron)
    k.cyl(-2.62, (7.5 + ground) / 2, 0.1, 0.05, 0.05, 7.5 - ground, iron, 8)
    for (const y of [1.6, 3.4, 5.2, 6.9]) k.box(-2.62, y, 0.06, 0.16, 0.05, 0.1, iron)
    // Low stone kerbs and the clipped shrubs behind them.
    for (const [l, r] of gableKerbs) {
      const g = grade((l + r) / 2)
      k.box((l + r) / 2, g - 0.08, gableKerbOut, r - l, 0.62, 0.22, stone)
    }
    for (const x of gableShrubs) {
      const g = grade(x)
      k.ball(x, g + 0.45, 0.5, 0.52, 0.62, 0.42, '#2f3d2a')
      k.ball(x + 0.16, g + 0.78, 0.5, 0.38, 0.46, 0.34, '#354630')
      k.ball(x - 0.22, g + 0.66, 0.54, 0.34, 0.4, 0.32, '#2b3826')
    }
  })
}

/** Black Cambridge lantern on a scrolled bracket. */
export function bracketLamp(k: Kit, lx: number, ly: number) {
  k.rod(lx, ly - 0.55, 0.02, lx, ly - 0.08, 0.72, 0.018, iron, 6)
  k.rod(lx, ly - 0.08, 0.02, lx, ly - 0.08, 0.74, 0.018, iron, 6)
  k.cyl(lx, ly - 0.03, 0.74, 0.1, 0.06, 0.09, iron, 6)
  k.cyl(lx, ly + 0.22, 0.74, 0.19, 0.115, 0.42, 'glass:#c9c7b4', 4, 0, Math.PI / 4)
  for (const [u, v] of [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ])
    k.rod(
      lx + u * 0.082,
      ly + 0.01,
      0.74 + v * 0.082,
      lx + u * 0.135,
      ly + 0.43,
      0.74 + v * 0.135,
      0.011,
      iron,
      4
    )
  k.cyl(lx, ly + 0.52, 0.74, 0.07, 0.235, 0.18, iron, 4, 0, Math.PI / 4)
  k.cyl(lx, ly + 0.67, 0.74, 0.03, 0.07, 0.13, iron, 6)
}

/** Distances along the lane from the corner of Newnham Road. */
const laneSashes = [6.1, 8.35, 10.7, 13.35, 16.1, 18.3]
const laneLights = [3.75, 6.1, 8.35, 10.7, 16.1, 18.3]
const laneDormers = [5.5, 10.4, 15.3]
const laneDoor = 13.35

function laneFront(k: Kit, site: Feature) {
  const [a, b] = [site.points[6], site.points[7]]
  elevation(k, site, a, b, (w, base, grade) => {
    const at = (d: number) => d - w / 2
    const sashes = laneSashes.map((d) => opening(at(d), 0.96, 2.95, 4.58, 0.08))
    const low = laneLights.map((d) => {
      const g = grade(at(d))
      return opening(at(d), 0.76, g + 0.82, g + 1.9, 0.08)
    })
    const blind = opening(at(3.75), 0.8, 3.2, 4.5, 0.07)
    const g = grade(at(laneDoor))
    const door = opening(at(laneDoor), 0.92, g + 0.1, g + 2.12, 0.1)
    masonry(k, w, base, 5, gault, [...sashes, ...low, blind, door], white)
    k.box(blind.x, 3.85, -0.075, 0.8, 1.3, 0.012, gault)
    // The recess is lined with brick.
    for (const t of [-1, 1]) k.box(blind.x + t * 0.396, 3.85, -0.034, 0.008, 1.3, 0.07, gault)
    k.box(blind.x, 3.204, -0.034, 0.8, 0.008, 0.07, gault)
    dressings(k, blind, dark, false)
    for (const o of sashes) {
      joinery(k, o, { cols: 3, rows: 4, sash: true })
      dressings(k, o)
    }
    for (const o of low) {
      joinery(k, o, { cols: 3, rows: 2, sash: true, frame: 0.07 })
      segment(k, o, gault)
      k.box(o.x, o.sill - 0.03, 0.01, o.w + 0.06, 0.06, 0.16, white)
    }
    // White side door under a bracketed lead hood, seen in 2008.
    k.box(door.x, (door.sill + door.head) / 2, -0.08, 0.92, 2.02, 0.05, white)
    for (const s of [-1, 1])
      for (const [y, h] of [
        [0.5, 0.62],
        [1.4, 0.88],
      ])
        k.box(door.x + s * 0.2, g + y + 0.1, -0.05, 0.28, h, 0.018, '#e4e1d6')
    k.box(door.x, g + 0.03, 0.08, 1.1, 0.14, 0.34, stone)
    for (const s of [-1, 1]) {
      k.box(door.x + s * 0.53, g + 1.13, 0.02, 0.13, 2.1, 0.09, white)
      k.box(door.x + s * 0.5, g + 2.13, 0.16, 0.08, 0.26, 0.3, white)
    }
    k.box(door.x, g + 2.32, 0.2, 1.4, 0.1, 0.44, white)
    k.box(door.x, g + 2.41, 0.2, 1.46, 0.06, 0.5, lead, 0.12)
    // Pale boards under the eaves, black gutter on wrought brackets.
    k.box(0, 4.97, 0.21, w, 0.04, 0.42, '#d9d5c7')
    k.box(0, 4.98, 0.46, w + 0.06, 0.11, 0.12, iron)
    for (let i = 0; i < 9; i++) {
      const x = at(1.1 + i * 2.2)
      k.rod(x, 4.45, 0.02, x, 4.94, 0.42, 0.013, iron, 5)
      k.rod(x, 4.93, 0, x, 4.93, 0.42, 0.012, iron, 5)
    }
    for (const d of [7.25, 14.7]) {
      const foot = grade(at(d))
      k.cyl(at(d), (4.55 + foot) / 2, 0.09, 0.045, 0.045, 4.55 - foot, iron, 8)
      k.rod(at(d), 4.53, 0.09, at(d), 4.9, 0.42, 0.045, iron, 8)
      k.box(at(d), 2.4, 0.05, 0.15, 0.05, 0.1, iron)
    }
    k.box(at(0.75), 3.62, 0.012, 0.92, 0.2, 0.024, '#e9e6da')
    k.sign(at(0.75), 3.62, 0.027, 0.9, 0.18, 'MALTING LANE', '#e9e6da', '#262624', 0, {
      border: false,
      weight: 700,
      height: 0.62,
      font: 'Arial,sans-serif',
      pixelsPerMetre: 500,
    })
    // At the join with the Old Oast House.
    bracketLamp(k, at(19.35), 4.42)
  })
}

/** Wide casement dormer in a lower slope, under a lifted edge of the roof. */
function slopeDormer(k: Kit, s: number, z: number, w: number, cols: number, sill = 5.92, head = 7.12) {
  const face = 4.36,
    top = head + 0.14
  k.at(side(s, face, 0, z)[0], 0, z, (s * Math.PI) / 2, () => {
    // Local z points out of the roof here.
    const o = opening(0, w, sill, head, 0)
    joinery(k, o, { cols, rows: 3, posts: cols / 2 - 1, frame: 0.09 })
    k.box(0, sill - 0.05, 0.06, w + 0.1, 0.08, 0.2, white)
    k.box(0, head + 0.07, 0.03, w + 0.16, 0.14, 0.16, white)
    for (const t of [-1, 1]) {
      const x = (t * w) / 2
      flat(
        k,
        [
          [x, sill - 0.1, 0],
          [x, top, 0],
          [x, 7.95, -1.1],
          [x, 6.4, -0.32],
        ],
        lead,
        [t, 0, 0]
      )
    }
    flat(
      k,
      [
        [-w / 2 - 0.12, top, 0.16],
        [w / 2 + 0.12, top, 0.16],
        [w / 2 + 0.12, 8.06, -1.16],
        [-w / 2 - 0.12, 8.06, -1.16],
      ],
      tiles,
      [0, 1, 0]
    )
    for (const t of [-1, 1])
      flat(
        k,
        [
          [(t * w) / 2 + t * 0.12, top - 0.05, 0.16],
          [(t * w) / 2 + t * 0.12, top, 0.16],
          [(t * w) / 2 + t * 0.12, 8.06, -1.16],
          [(t * w) / 2 + t * 0.12, 7.9, -1.16],
        ],
        lead,
        [t, 0, 0]
      )
  })
}

const cheek = -4.2
function roofs(k: Kit) {
  // Wall space of the gable: x to the lane, z back into the plot is negative.
  slopes(k, 1, swept, 0.09, -depth)
  slopes(k, -1, swept, 0.09, cheek)
  slopes(k, -1, inner, cheek, -depth)
  // The sweep ends in a brick cheek beside the kiln.
  for (let i = 1; i < 5; i++) {
    const [o, y] = swept[i],
      [p, q] = swept[i + 1],
      [u, v] = inner[i],
      [m, n] = inner[i + 1]
    flat(
      k,
      [side(-1, u, v, cheek), side(-1, o, y, cheek), side(-1, p, q, cheek), side(-1, m, n, cheek)],
      gault,
      [0, 0, -1]
    )
  }
  const ridge = (z: number): Point => [0, 10.52, z]
  k.rod(...ridge(0.1), ...ridge(-depth), 0.095, 'slate:#9c8f76', 6)
  // Lead roll at the break of each slope.
  for (const s of [-1, 1])
    k.rod(...side(s, 3.24, 8.02, 0.08), ...side(s, 3.24, 8.02, -depth), 0.045, 'metal:#c3c5c0', 6)
  // Eaves soffit on the garden side.
  flat(
    k,
    [
      side(-1, 5.36, 4.93, 0),
      side(-1, 5.36, 4.93, -depth),
      side(-1, 4.9, 4.93, -depth),
      side(-1, 4.9, 4.93, 0),
    ],
    '#d9d5c7',
    [0, -1, 0]
  )
  chimney(k, 0, -5, 1.15, 1.75, 9.4, 12.75, 6)
  chimney(k, 0, -19.05, 1.15, 1.5, 9.4, 12.3, 5)
  for (const d of laneDormers) slopeDormer(k, 1, -d, 2.3, 8)
  for (const d of [13.4, 17]) slopeDormer(k, -1, -d, 1.5, 4)
  // The long white dormer above the kiln, with two casements of four lights.
  const from = -6.4,
    to = -11,
    out = 2.55,
    head = 9.42
  k.at(-out, 0, (from + to) / 2, -Math.PI / 2, () => {
    const w = from - to,
      sill = 8.3
    k.box(0, (sill + head) / 2 - 0.06, -0.06, w, head - sill + 0.32, 0.12, white)
    for (const x of [-1.15, 1.15]) {
      const o = opening(x, 1.5, sill + 0.14, head - 0.12, 0)
      joinery(k, o, { cols: 4, rows: 3, posts: 1, frame: 0.07 })
    }
    k.box(0, head + 0.05, 0.06, w + 0.2, 0.09, 0.3, white)
    for (const t of [-1, 1])
      flat(
        k,
        [
          [(t * w) / 2, 8.2, 0],
          [(t * w) / 2, head, 0],
          [(t * w) / 2, 9.9, -1.75],
        ],
        white,
        [t, 0, 0]
      )
    flat(
      k,
      [
        [-w / 2 - 0.1, head + 0.1, 0.2],
        [w / 2 + 0.1, head + 0.1, 0.2],
        [w / 2 + 0.1, 9.98, -1.8],
        [-w / 2 - 0.1, 9.98, -1.8],
      ],
      lead,
      [0, 1, 0]
    )
  })
}

function gardenSide(k: Kit, site: Feature) {
  const p = site.points
  // Beside the gable, one tall sash shows over the garden wall.
  elevation(k, site, p[4], p[5], (w, base) => {
    const o = opening(0.05, 0.98, 2.3, 4.2, 0.08)
    masonry(k, w, base, 5, gault, [o], white)
    joinery(k, o, { cols: 3, rows: 4, sash: true, frame: 0.1 })
    dressings(k, o)
    k.box(0, 4.95, 0.45, w + 0.1, 0.11, 0.12, iron)
  })
  elevation(k, site, p[0], p[1], (w, base, grade) => {
    const g = grade(0)
    const holes = [-2.7, 0.2, 2.7].map((x) => opening(x, 0.98, 2.95, 4.5, 0.08))
    const low = [-2.7, 2.7].map((x) => opening(x, 1.05, g + 0.8, g + 2, 0.08))
    const door = opening(0.2, 0.96, g + 0.1, g + 2.15, 0.1)
    masonry(k, w, base, 5, gault, [...holes, ...low, door], white)
    for (const o of [...holes, ...low]) {
      joinery(k, o, { cols: 3, rows: 4, sash: true })
      dressings(k, o)
    }
    plankDoor(k, 0.2, g + 0.1, 0.96, 2.05, -0.08)
    k.box(0, 4.95, 0.45, w + 0.1, 0.11, 0.12, iron)
  })
}

// The kiln is square and turned by 25 degrees from the house. These figures
// are in the wall space of its garden front, with the drum 3.7 m behind it.
const drum = 3.7,
  eaves = 4.78
function kiln(k: Kit, site: Feature) {
  const p = site.points,
    [a, b] = [p[2], p[3]]
  elevation(k, site, p[1], p[2], (w, base) => masonry(k, w, base, eaves, gault))
  elevation(k, site, p[2], p[3], (w, base) => {
    masonry(k, w, base, eaves, gault)
    // Old red patches in the brown brick.
    for (const [x, y, u, v] of [
      [-1.9, 3.1, 1.7, 1.1],
      [1.6, 2.2, 2.2, 0.9],
    ])
      flat(k, patch(x, y, u, v), 'stock:#d3c8b6', [0, 0, 1])
  })
  elevation(k, site, p[3], p[4], (w, base, grade) => {
    const o = opening(3.1, 0.72, 2.75, 3.95, 0.08)
    masonry(k, w, base, eaves, gault, [o], white)
    joinery(k, o, { cols: 2, rows: 3, frame: 0.09 })
    dressings(k, o)
    for (const [x, y, u, v] of [
      [-2.4, 3.2, 2.6, 1.2],
      [0.6, 2.9, 1.7, 1.5],
    ])
      flat(k, patch(x, y, u, v), 'stock:#d3c8b6', [0, 0, 1])
    k.cyl(-0.2, (eaves + grade(-0.2)) / 2, 0.08, 0.045, 0.045, eaves - grade(-0.2), iron, 8)
  })
  const width = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2,
    yaw = Math.atan2(a[1] - b[1], b[0] - a[0]),
    mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const local = ([x, z]: Vec2): Vec2 => {
    const u = x - mid[0],
      v = z - mid[1]
    return [u * Math.cos(yaw) - v * Math.sin(yaw), u * Math.sin(yaw) + v * Math.cos(yaw)]
  }
  // The skirt meets the lower slope of the house along a line inside its wall.
  const c = local(p[0]),
    d = local(p[5]),
    len = Math.hypot(d[0] - c[0], d[1] - c[1])
  const inward: Vec2 = [(d[1] - c[1]) / len, -(d[0] - c[0]) / len]
  const wallAt = (x: number) => c[1] + ((x - c[0]) * (d[1] - c[1])) / (d[0] - c[0])
  const behind = (x: number, z: number) => (x - c[0]) * inward[0] + (z - c[1]) * inward[1]
  const over = 0.36,
    s = width + over
  const back = (x: number) => wallAt(x) + 0.12 / inward[1]
  const rim: Point[] = []
  const add = (x: number, z: number) => {
    const inside = behind(x, z)
    rim.push([x, Math.max(eaves, eaves + 0.72 * Math.min(1, Math.max(0, (inside + 0.75) / 0.87))), z])
  }
  const corners: Vec2[] = [
    [-s, over],
    [s, over],
    [s, back(s)],
    [-s, back(-s)],
  ]
  // Which side of the skirt each point of the rim begins.
  const sides: number[] = []
  corners.forEach(([x, z], i) => {
    const [u, v] = corners[(i + 1) % 4],
      n = [14, 16, 14, 12][i]
    for (let j = 0; j < n; j++) {
      add(x + ((u - x) * j) / n, z + ((v - z) * j) / n)
      sides.push(i)
    }
  })
  const upper = 8,
    neck = 0.84,
    rake = 2.1
  // Where cone and skirt meet, a lead roll dips on each side and rises at the hips.
  const join = rim.map(([x, y, z]): Point => {
    const t = Math.atan2(z + drum, x)
    const north = z < -drum - 1.5 && y > eaves + 0.1
    let h = 5.98 - 0.52 * Math.cos(4 * t)
    if (north) h = Math.max(h, 5.72)
    const r = neck + (upper - h) / rake
    return [Math.cos(t) * r, h, Math.sin(t) * r - drum]
  })
  k.at(mid[0], 0, mid[1], yaw, () => {
    const n = rim.length
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n,
        [A, B, C, D] = [rim[i], rim[j], join[j], join[i]]
      const out: Point = [A[0] + B[0], 6, A[2] + B[2] + 2 * drum]
      // Courses run level along the eaves of each side.
      const [u0, w0] = corners[sides[i]],
        [u1, w1] = corners[(sides[i] + 1) % 4]
      const e: Point = unit([u1 - u0, 0, w1 - w0])
      const run = (q: Point): [number, number] => {
        const f = minus(q, [u0, eaves, w0]),
          along = dot(f, e)
        return [along, Math.sqrt(Math.max(0, dot(f, f) - along * along))]
      }
      // The skirt sweeps up to the hips. Six rings keep its shading even.
      const rings = 6
      const between = (p: Point, q: Point, f: number) => p.map((v, c) => v + (q[c] - v) * f) as Point
      for (let ring = 0; ring < rings; ring++) {
        const [f, g] = [ring / rings, (ring + 1) / rings]
        const [P, Q, R, S] = [between(A, D, f), between(B, C, f), between(B, C, g), between(A, D, g)]
        for (const tri of [
          [P, Q, R],
          [P, R, S],
        ]) {
          const m = cross(minus(tri[1], tri[0]), minus(tri[2], tri[0]))
          if (Math.hypot(...m) < 1e-5) continue
          const order = dot(m, out) > 0 ? tri : [tri[0], tri[2], tri[1]]
          k.tri(order[0], order[1], order[2], tiles, [run(order[0]), run(order[1]), run(order[2])])
        }
      }
      k.rod(...D, ...C, 0.055, 'metal:#b9bcb8', 5)
      const turn = (q: Point) => Math.atan2(q[2] + drum, q[0])
      let u = turn(D),
        v = turn(C)
      if (v - u > Math.PI) u += 2 * Math.PI
      if (u - v > Math.PI) v += 2 * Math.PI
      const ring = (t: number): Point => [Math.cos(t) * neck, upper, Math.sin(t) * neck - drum]
      const [E, F] = [ring(v), ring(u)]
      const uv = (t: number, y: number): [number, number] => [t * 1.6, (y - 5) * 1.11]
      const face: [Point, [number, number]][] = [
        [D, uv(u, D[1])],
        [C, uv(v, C[1])],
        [E, uv(v, upper)],
        [F, uv(u, upper)],
      ]
      for (const [x, y, z] of [
        [0, 1, 2],
        [0, 2, 3],
      ]) {
        const [P, Q, R] = [face[x], face[y], face[z]]
        const m = cross(minus(Q[0], P[0]), minus(R[0], P[0]))
        if (Math.hypot(...m) < 1e-5) continue
        const outward: Point = [Math.cos((u + v) / 2), 0.4, Math.sin((u + v) / 2)]
        if (dot(m, outward) > 0) k.tri(P[0], Q[0], R[0], tiles, [P[1], Q[1], R[1]])
        else k.tri(P[0], R[0], Q[0], tiles, [P[1], R[1], Q[1]])
      }
      // Gutter and the dark underside of the overhang.
      if (A[1] < eaves + 0.02 && B[1] < eaves + 0.02)
        k.rod(A[0], A[1] - 0.05, A[2], B[0], B[1] - 0.05, B[2], 0.05, iron, 6)
    }
    flat(
      k,
      [
        [-s, eaves - 0.06, over],
        [s, eaves - 0.06, over],
        [s, eaves - 0.06, -width * 2],
        [-s, eaves - 0.06, -4.6],
      ],
      '#4b4438',
      [0, -1, 0]
    )
    // White glazed lantern under a flat cap.
    k.at(0, 0, -drum, Math.PI / 6, () => {
      k.cyl(0, upper + 0.05, 0, neck + 0.02, neck + 0.07, 0.14, white, 6)
      k.cyl(0, upper + 0.46, 0, 0.94, 0.76, 0.7, 'glass:#93a4ab', 6)
      for (let i = 0; i < 6; i++) {
        const t = (i * Math.PI) / 3,
          v = t + Math.PI / 3
        const on = (r: number, y: number, a: number): Point => [Math.sin(a) * r, y, Math.cos(a) * r]
        k.rod(...on(0.78, upper + 0.1, t), ...on(0.95, upper + 0.8, t), 0.035, white, 5)
        k.rod(...on(0.86, upper + 0.45, t), ...on(0.86, upper + 0.45, v), 0.016, white, 4)
      }
      k.cyl(0, upper + 0.85, 0, 1.06, 1.0, 0.12, white, 6)
      k.cyl(0, upper + 0.95, 0, 0.2, 1.12, 0.12, lead, 6)
    })
  })
}
const patch = (x: number, y: number, w: number, h: number): Point[] => [
  [x - w / 2, y - h / 2, 0.012],
  [x + w / 2 - 0.2, y - h / 2, 0.012],
  [x + w / 2, y + h / 3, 0.012],
  [x + w / 5, y + h / 2, 0.012],
  [x - w / 2 + 0.15, y + h / 3, 0.012],
]

function boundary(k: Kit, site: Feature) {
  const [a, b] = gardenWall
  elevation(k, site, a, b, (w, base) => {
    const x = gardenDoor - w / 2,
      foot = base - 0.2
    const mid = walkHeight((a[0] + b[0]) / 2 + 0.4, (a[1] + b[1]) / 2) - foundationLevel(site)
    const top = mid + gardenWallHigh
    const g = walkHeight(a[0] + 0.6, a[1] - gardenDoor) - foundationLevel(site)
    const door = opening(x, 1.02, foot, g + 2.05, 0.2)
    masonry(k, w, foot, top, garden, [door], garden)
    flat(
      k,
      [
        [w / 2, foot, -gardenWallThick],
        [-w / 2, foot, -gardenWallThick],
        [-w / 2, top, -gardenWallThick],
        [w / 2, top, -gardenWallThick],
      ],
      garden,
      [0, 0, -1],
      foot
    )
    for (const s of [-1, 1])
      flat(
        k,
        [
          [(s * w) / 2, foot, 0],
          [(s * w) / 2, foot, -gardenWallThick],
          [(s * w) / 2, top, -gardenWallThick],
          [(s * w) / 2, top, 0],
        ],
        garden,
        [s, 0, 0]
      )
    // Brick on edge above a course that stands out.
    for (const [l, r] of [
      [-w / 2, x - 0.86],
      [x + 0.86, w / 2],
    ]) {
      k.box((l + r) / 2, top - 0.05, -gardenWallThick / 2, r - l, 0.075, gardenWallThick + 0.09, garden)
      k.box((l + r) / 2, top + 0.05, -gardenWallThick / 2, r - l, 0.12, gardenWallThick + 0.02, coping)
    }
    // Raised surround and flat arch of the green door.
    for (const s of [-1, 1])
      k.box(
        x + s * 0.69,
        (foot + top + 0.12) / 2,
        -gardenWallThick / 2,
        0.36,
        top + 0.12 - foot,
        gardenWallThick + 0.1,
        garden
      )
    k.box(x, top + 0.09, -gardenWallThick / 2, 1.04, 0.3, gardenWallThick + 0.1, garden)
    k.box(x, top + 0.31, -gardenWallThick / 2, 1.9, 0.13, gardenWallThick + 0.2, coping)
    const arch = 7
    for (let i = 0; i < arch; i++) {
      const t = (i + 0.5) / arch - 0.5
      k.box(x + t * 1.14, g + 2.12 - 0.5 * t * t, 0.03, 0.155, 0.24, 0.08, dark, 0, 0, -t * 0.7)
    }
    plankDoor(k, x, g - 0.04, 1.02, 2.12, -0.14)
    k.box(x, g - 0.03, -0.05, 1.02, 0.1, 0.3, stone)
  })
}

export function maltingHouse(k: Kit, site: Feature) {
  eastFront(k, site)
  laneFront(k, site)
  gardenSide(k, site)
  kiln(k, site)
  const [a, b] = gable
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    roofs(k)
    // The west gable stands 3 m above the roof of the Old Oast House.
    gableHead(k, -depth + 0.02, -1, inner, swept, 0, gault)
  })
  if (k.scope === 'district') boundary(k, site)
}

// The rear range of the maltings, early 19th century, a small hall since 1912.
// The order and size of its openings follow the view of 2021 and are
// measured from its west end by eye. The garden side is an estimate.
export function oastHouse(k: Kit, site: Feature) {
  const p = site.points
  const low = 4.92,
    high = 5.2
  elevation(k, site, p[4], p[5], (w, base, grade) => {
    const at = (d: number) => w / 2 - d
    const hole = (d: number, wide: number, sill: number, tall: number) => {
      const g = grade(at(d))
      return opening(at(d), wide, g + sill, g + sill + tall, 0.07)
    }
    const doors = [hole(0.72, 0.82, 0.1, 2), hole(6.7, 0.86, 0.1, 1.95)]
    const loading = hole(9.9, 0.95, 2.55, 1.9)
    const casements = [3.1, 6.7, 13, 16.4].map((d) => opening(at(d), 0.72, 3.75, 4.55, 0.07))
    const lights = [hole(3.3, 0.8, 0.55, 1), hole(12.9, 0.72, 0.5, 0.85), hole(16.6, 0.72, 0.5, 0.85)]
    masonry(k, w, base, low, worn, [...doors, loading, ...casements, ...lights], white)
    for (const o of doors) {
      const y = (o.sill + o.head) / 2,
        h = o.head - o.sill
      k.box(o.x, y, -0.05, o.w, h, 0.05, white)
      for (let i = 1; i < 6; i++) k.box(o.x + (i / 6 - 0.5) * o.w, y, -0.022, 0.012, h, 0.008, '#cfcbbf')
      k.box(o.x, o.head + 0.13, 0.01, o.w + 0.16, 0.2, 0.07, white)
      k.box(o.x, o.sill - 0.05, 0.03, o.w + 0.1, 0.1, 0.24, stone)
      k.ball(o.x + 0.3, o.sill + 1, 0, 0.025, 0.025, 0.025, iron)
    }
    joinery(k, loading, { cols: 2, rows: 5, posts: 1, frame: 0.08 })
    for (const o of casements) joinery(k, o, { cols: 2, rows: 2, posts: 1, frame: 0.07 })
    for (const o of lights) {
      joinery(k, o, { cols: 2, rows: 2, frame: 0.07 })
      k.box(o.x, o.head + 0.1, -0.02, o.w + 0.2, 0.2, 0.056, 'stock:#b8917f')
    }
    for (const o of [loading, ...casements, ...lights])
      k.box(o.x, o.sill - 0.03, 0.01, o.w + 0.08, 0.06, 0.16, white)
    // The long patch of darker brick between the storeys.
    for (const [d, y, long] of [
      [4.4, 2.75, 3.2],
      [12.6, 2.5, 3.6],
      [17.4, 2.72, 2.6],
    ])
      k.box(at(d), y, -0.015, long, 0.16, 0.055, 'stock:#ab8674')
    k.box(0, low + 0.0, 0.1, w, 0.05, 0.2, '#6d5a49')
    k.box(0, low + 0.03, 0.26, w, 0.11, 0.12, iron)
    for (let i = 0; i < 8; i++) k.box(at(1.3 + i * 2.45), low - 0.05, 0.13, 0.03, 0.05, 0.26, iron)
    for (const d of [0.12, 8.3]) {
      const x = at(d) - (d < 1 ? 0.05 : 0),
        g = grade(x)
      k.cyl(x, (low + g) / 2, 0.08, 0.045, 0.045, low - g, iron, 8)
    }
  })
  elevation(k, site, p[2], p[3], (w, base, grade) => {
    const g = grade(0)
    const holes = [-7.2, -3.6, 3.6, 7.2].map((x) => opening(x, 1.05, g + 1, g + 2.5, 0.08))
    const upper = [-5.4, -1.8, 1.8, 5.4].map((x) => opening(x, 0.9, 3.75, 4.75, 0.08))
    const door = opening(0, 1.3, g + 0.1, g + 2.25, 0.1)
    masonry(k, w, base, high, gault, [...holes, ...upper, door], white)
    for (const o of holes) {
      joinery(k, o, { cols: 3, rows: 4, sash: true })
      dressings(k, o)
    }
    for (const o of upper) {
      joinery(k, o, { cols: 4, rows: 2, posts: 1, frame: 0.07 })
      dressings(k, o)
    }
    joinery(k, door, { cols: 4, rows: 4, posts: 1, frame: 0.1 })
    k.box(0, high, 0.24, w, 0.1, 0.12, iron)
    k.box(0, high + 0.03, 0.1, w, 0.07, 0.2, '#6d5a49')
  })
  // The short return at the west corner stands farther in, so its wall reaches higher.
  elevation(k, site, p[0], p[1], (w, base) => {
    masonry(k, w, base, high + 0.78, gault)
    k.box(0, high + 0.71, 0.1, w, 0.07, 0.2, '#6d5a49')
    k.box(0, high + 0.68, 0.24, w, 0.1, 0.12, iron)
  })
  elevation(k, site, p[1], p[2], (w, base) => masonry(k, w, base, high, gault))
  // One even roof between the two taller neighbours. The ridge runs along the middle.
  const [ne, nw] = [p[4], p[5]],
    [sw, se] = [p[2], p[3]]
  elevation(k, site, ne, nw, (w) => {
    const over = 0.3,
      top = 7.32
    const rel = ([x, z]: Vec2): Vec2 => {
      const yaw = Math.atan2(ne[1] - nw[1], nw[0] - ne[0]),
        u = x - (ne[0] + nw[0]) / 2,
        v = z - (ne[1] + nw[1]) / 2
      return [u * Math.cos(yaw) - v * Math.sin(yaw), u * Math.sin(yaw) + v * Math.cos(yaw)]
    }
    const e = rel(se),
      s = rel(sw),
      f = rel(p[1]),
      c = rel(p[0])
    const ridge = (x: number): Point => [x, top, -4.95]
    const l = -w / 2,
      r = w / 2
    flat(k, [[l, low + 0.02, over], [r, low + 0.02, over], ridge(r), ridge(l)], tiles, [0, 1, 0])
    // The garden slope, with the short return at the west corner.
    flat(k, [[e[0], high, e[1] - over], [s[0], high, s[1] - over], ridge(s[0]), ridge(l)], tiles, [0, 1, 0])
    const plane = (z: number) => high + ((z - (s[1] - over)) * (top - high)) / (-4.95 - (s[1] - over))
    const y = plane(f[1] - over)
    flat(
      k,
      [[s[0] - 0.12, y - 0.004, f[1] - over], [c[0], y - 0.004, c[1] - over], ridge(r), ridge(s[0] - 0.12)],
      tiles,
      [0, 1, 0]
    )
    flat(
      k,
      [
        [s[0], high - 0.1, s[1]],
        [f[0], high - 0.1, f[1]],
        [f[0], plane(f[1]), f[1]],
        [s[0], plane(s[1]), s[1]],
      ],
      gault,
      [1, 0, 0]
    )
    k.rod(...ridge(l), ...ridge(r), 0.09, 'slate:#9c8f76', 6)
    // Gable ends, mostly hidden by the neighbours.
    for (const [x, back, out] of [
      [l, e[1], -1],
      [r, c[1], 1],
    ])
      flat(
        k,
        [
          [x, 0, 0],
          [x, 0, back],
          [x, high - 0.05, back],
          [x, top, -4.95],
          [x, low, 0],
        ],
        gault,
        [out, 0, 0]
      )
    // Rooflights lie in the slope to the lane.
    const angle = Math.atan2(top - low, 4.95 + over)
    const onSlope = (t: number): [number, number] => [low + t * (top - low), over - t * (4.95 + over)]
    for (const [d, long] of [
      [4.2, 1.6],
      [7.6, 1.6],
      [11, 1.6],
    ]) {
      const [yy, zz] = onSlope(0.56)
      k.box(w / 2 - d, yy + 0.05, zz + 0.02, 0.82, 0.07, long, 'metal:#555a5c', angle)
      k.box(w / 2 - d, yy + 0.075, zz + 0.03, 0.68, 0.05, long - 0.14, 'glass:#5d6b77', angle)
    }
    // Two small box dormers near the Malting House.
    for (const d of [14.2, 17.2]) {
      const x = w / 2 - d,
        z = -1.15,
        sill = 5.72
      k.box(x, 6.05, z - 0.65, 1.15, 0.95, 1.3, lead)
      k.at(x, 0, z, 0, () =>
        joinery(k, opening(0, 0.95, sill + 0.04, 6.44, 0), { cols: 2, rows: 2, posts: 1, frame: 0.07 })
      )
      k.box(x, 6.56, z - 0.72, 1.32, 0.09, 1.7, lead)
    }
  })
}
