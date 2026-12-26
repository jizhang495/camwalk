import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { panel, sheet, stroke, type Opening, type Point } from '../blocks/botolphMasonry'
import { foundationLevel, wallFooting } from '../foundations'
import { terrain, type Kit } from '../kit'
import { nearest, roadWidth, yawOf } from '../streetPlan'
import { archRing, brass, flatArch, houseSash, panelledDoor, pots, roundHead, shaft } from './jesusLaneHouses'
import { floor, gap, reach, type Line } from './radegundPlan'
import { localFootway } from './roadSection'
import { slope } from './wesleyCourt'

// Openings, ironwork and roof parts shared by 47 to 58 Jesus Lane. Heights are
// metres above the pavement, which is level along each group of houses.
export const white = '#efeadd',
  blue = 'enamel:#2c478c',
  iron = 'metal:#292829',
  slates = 'slate:#8d9299',
  lead = '#83878a',
  sills = 'paintedStock:#e6e1d3',
  whitewash = 'paintedStock:#ebe8dc',
  stone = 'stone:#b4b6ad',
  worn = 'stone:#a0a298',
  nosing = 'stone:#c3c5bb',
  gravel = 'aggregate:#c3ab84',
  flags = 'pavement:#cbc5b9',
  dark = 'matte:#1f1e1c'
// The fronts never see the sun, and the scan of stock brick turns brown in shade.
// These greenish greys bring it back to the colour of the photographs.
export const laneGault = ['stock:#dfe4d6', 'stock:#e9ecdf', 'stock:#d3dacb']
/** The sunny garden side. */
export const gardenGault = 'stock:#cdd0be'
export const rubbed = 'stock:#e6e4cf'
const both = [-1, 1]

/** Ground floor and first floor windows stand on the same two levels all along the lane. */
export const levels = { ground: [1.73, 3.74], first: [4.63, 6.42], door: 3.74 } as const

export type Hole = Opening
export const hole = (x: number, w: number, sill: number, head: number, depth = 0.1): Hole => ({
  x,
  w,
  sill,
  head,
  depth,
})

export type Face = { w: number; base: number; lift: number; ground: (u: number, v: number) => number }
/** Work on one wall. X runs from its left end, Y from the pavement and Z out of the wall. */
export function face(k: Kit, site: Feature, line: Line, datum: number, paint: (f: Face) => void) {
  const { a, b, at, w } = line,
    level = foundationLevel(site),
    lift = datum - level,
    street = k.scope !== 'building'
  const ground = (u: number, v: number) => (street ? terrainHeight(...at(u, v)) - datum : 0)
  const base = street ? wallFooting(a, b, level, -0.16) - lift : 0
  const [x, z] = at(0, 0)
  k.at(x, lift, z, yawOf(a, b), () => paint({ w, base, lift, ground }))
}

/** Brick between two levels, cut round the openings. The returns may have a coat of paint. */
export function wall(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  tint: string,
  holes: Hole[] = [],
  foot = false,
  lining = tint
) {
  const mine = holes
    .filter((o) => o.sill < high - 1e-4 && o.head > low + 1e-4 && o.x > l && o.x < r)
    .sort((a, b) => a.x - b.x)
  const light = (y: number) => (foot ? 0.72 + 0.28 * Math.min(1, (y - low) / 0.6) : 1)
  const cuts = [low, high, ...(foot ? [low + 0.6] : []), ...mine.flatMap((o) => [o.sill, o.head])]
  const rows = [...new Set(cuts.filter((y) => y >= low && y <= high))].sort((a, b) => a - b)
  for (let i = 1; i < rows.length; i++) {
    const [y, v] = [rows[i - 1], rows[i]]
    if (v - y < 1e-4) continue
    let from = l
    const pier = (to: number) => {
      if (to - from > 1e-4)
        panel(k, (from + to) / 2, (y + v) / 2, 0, to - from, v - y, tint, light(y), light(v))
    }
    for (const o of mine) {
      if (o.sill >= v - 1e-5 || o.head <= y + 1e-5) continue
      pier(o.x - o.w / 2)
      from = o.x + o.w / 2
    }
    pier(r)
  }
  for (const { x, w, sill, head, depth } of mine) {
    const [p, q, a, b] = [x - w / 2, x + w / 2, Math.max(sill, low), Math.min(head, high)]
    sheet(k, [p, b, 0], [p, a, 0], [p, a, -depth], [p, b, -depth], lining, 1, 0.75)
    sheet(k, [q, a, 0], [q, b, 0], [q, b, -depth], [q, a, -depth], lining, 1, 0.75)
    if (sill >= low) sheet(k, [p, a, 0], [q, a, 0], [q, a, -depth], [p, a, -depth], lining, 1, 0.8)
    if (head <= high) sheet(k, [q, b, 0], [p, b, 0], [p, b, -depth], [q, b, -depth], lining, 0.7, 0.55)
  }
}

/** Narrow recess between two bays. Three courses step out over it and three back under it. */
export const slotDepth = 0.1
export const slotHole = (x: number, low: number, high: number, w = 0.48) => hole(x, w, low, high, slotDepth)
export function slot(k: Kit, { x, w, sill, head, depth }: Hole, tint: string) {
  panel(k, x, (sill + head) / 2, -depth, w, head - sill, tint, 0.76, 0.68)
  for (let i = 0; i < 3; i++) {
    const d = 0.026 * (3 - i)
    k.box(x, head - 0.037 - i * 0.075, d / 2 - depth, w, 0.066, d, tint)
    k.box(x, sill + 0.037 + i * 0.075, d / 2 - depth, w, 0.066, d, tint)
  }
}
/** Shallow sunk panel under the eaves. */
export const sunk = (x: number) => hole(x, 1, 7.06, 7.44, 0.055)
export const backing = (k: Kit, { x, w, sill, head, depth }: Hole, tint: string) =>
  panel(k, x, (sill + head) / 2, -depth, w, head - sill, tint, 0.8, 0.66)

export type Lights = { columns?: number; rows?: number }
export function window(k: Kit, o: Hole, lights: Lights = {}, arch = true) {
  houseSash(k, o, { ...lights, trim: white, sill: sills, glass: 'glass:#37424c' })
  if (arch) flatArch(k, o, 0.3, 0.12, rubbed)
}
/** Low window of the basement. */
export function light(k: Kit, o: Hole, columns = 4, glass = 'glass:#2d3439') {
  const { x, w, sill, head, depth } = o,
    y = (sill + head) / 2,
    h = head - sill
  panel(k, x, y, 0.004 - depth, w, h, glass, 1, 0.7)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.035), y, 0.04 - depth, 0.07, h, 0.08, white)
    k.box(x, y + s * (h / 2 - 0.03), 0.04 - depth, w - 0.1, 0.06, 0.08, white)
  }
  k.box(x, y, 0.035 - depth, w - 0.1, 0.05, 0.05, white)
  for (let i = 1; i < columns; i++)
    panel(k, x + (i / columns - 0.5) * (w - 0.1), y, 0.03 - depth, 0.024, h - 0.08, white)
}

const leaf: [number, number][] = [
  [0.09, 0.36],
  [0.42, 0.79],
  [0.835, 0.95],
]
/** Six-panelled blue door in a white frame, set back under a glazed light. */
export function entrance(
  k: Kit,
  o: Hole,
  text?: string,
  pattern = true,
  plate = 1,
  tint = blue,
  line = 'enamel:#142a63'
) {
  const { x, w, sill, head, depth } = o,
    z = -depth
  const split = head - 0.4,
    inner = w - 0.14
  for (const s of both)
    k.box(x + s * (w / 2 - 0.035), (sill + head) / 2, z + 0.06, 0.07, head - sill, 0.12, white)
  k.box(x, head - 0.03, z + 0.05, inner, 0.06, 0.1, white)
  k.box(x, split, z + 0.05, inner, 0.07, 0.11, white)
  k.box(x, sill + 0.03, z + 0.07, w, 0.06, 0.2, nosing)
  panelledDoor(k, x, sill + 0.06, inner, split - sill - 0.09, z, tint, leaf, line)
  k.box(x + inner * 0.34, sill + 1.05, z + 0.04, 0.03, 0.09, 0.012, brass)
  const low = split + 0.035,
    high = head - 0.06,
    mid = (low + high) / 2
  panel(k, x, mid, z + 0.02, inner, high - low, 'glass:#3a444a', 1, 0.75)
  if (pattern) {
    // A diamond for the number between two crosses.
    const l = inner / 2,
      c = l * 0.36,
      bar = (a: number, b: number, u: number, v: number) =>
        stroke(k, x + a, b, x + u, v, z + 0.03, 0.026, white)
    for (const s of both) {
      bar(s * l, low, s * c * 0.5, high)
      bar(s * l, high, s * c * 0.5, low)
      bar(s * c * 0.5, high, s * c, mid)
      bar(s * c * 0.5, low, s * c, mid)
    }
  }
  if (text)
    k.sign(x, mid, z + 0.034, 0.19, 0.13, text, 'transparent', '#f1ede0', 0, {
      height: 0.9,
      border: false,
      pixelsPerMetre: 700,
    })
  if (plate) k.box(x + plate * (w / 2 + 0.2), sill + 1.35, 0.018, 0.13, 0.22, 0.036, '#a9a596')
}

/** Solid flight from the wall down to the railings. Returns the height of a tread at distance z. */
export function flight(k: Kit, f: Face, x: number, wide: number, top = floor) {
  const foot = f.ground(x, reach),
    n = 7,
    rise = (top - foot) / n,
    first = 0.3,
    tread = (reach - 0.08 - first) / (n - 1)
  for (let i = 0; i < n; i++) {
    const y = top - i * rise,
      d = first + i * tread,
      // Each step ends at the riser of the one above it, so the sides never overlap.
      back = i ? d - tread : -0.24
    k.box(x, (y + foot - 0.2) / 2, (back + d) / 2, wide, y - foot + 0.2, d - back, i % 2 ? worn : stone)
    k.box(x, y - 0.018, d - 0.06, wide + 0.03, 0.05, 0.16, nosing)
  }
  return (z: number) => top - Math.max(0, Math.ceil((z - first) / tread)) * rise
}

/** Swept handrail beside the steps, with crossed bars or plain ones below it. */
export function handrail(k: Kit, f: Face, x: number, under: (z: number) => number, crossed = true) {
  const foot = f.ground(x, reach)
  const line: Vec2[] = [
    [0.1, floor + 0.94],
    [0.5, floor + 0.78],
    [0.95, floor + 0.36],
    [1.4, foot + 1.24],
    [reach, foot + 1.12],
  ]
  const at = (z: number) => {
    const i = Math.max(
        1,
        line.findIndex(([u]) => u >= z)
      ),
      [[a, y], [b, v]] = [line[i - 1], line[i]]
    return y + ((v - y) * (z - a)) / (b - a)
  }
  for (let i = 1; i < line.length; i++)
    k.rod(x, line[i - 1][1], line[i - 1][0], x, line[i][1], line[i][0], 0.021, iron, 6)
  const bars = [0.1, 0.42, 0.76, 1.1, 1.44, reach]
  bars.forEach((z, i) => {
    const y = i === bars.length - 1 ? foot : under(z)
    k.box(x, (at(z) + y) / 2, z, i % 5 ? 0.02 : 0.034, at(z) - y, i % 5 ? 0.02 : 0.034, iron)
    if (!i || !crossed) return
    const u = bars[i - 1],
      lo = Math.max(y, under(u)) + 0.08,
      hi = Math.min(at(z), at(u)) - 0.06,
      run = z - u
    for (const s of both)
      k.box(
        x,
        (lo + hi) / 2,
        (z + u) / 2,
        0.012,
        Math.hypot(run, hi - lo),
        0.014,
        iron,
        s * Math.atan2(run, hi - lo)
      )
  })
}

/** Lattice panel of a landing: a cross laid over a diamond between two pairs of rails. */
export function lattice(k: Kit, w: number, low: number, high: number) {
  const h = high - low - 0.2,
    y = low + 0.06 + h / 2,
    n = Math.max(1, Math.round(w / 0.75)),
    cell = w / n
  for (const v of [low + 0.05, high - 0.13, high]) k.box(0, v, 0, w, 0.024, 0.03, iron)
  for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * w, (low + high) / 2, 0, 0.03, high - low, 0.03, iron)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * w
    for (const s of both) {
      k.box(x, y, 0, Math.hypot(cell, h), 0.016, 0.014, iron, 0, 0, s * Math.atan2(h, cell))
      k.box(x + s * cell * 0.34, y, 0, 0.014, h, 0.012, iron)
      for (const t of both)
        k.box(
          x + (s * cell) / 4,
          y + (t * h) / 4,
          0,
          Math.hypot(cell, h) / 2,
          0.014,
          0.012,
          iron,
          0,
          0,
          -s * t * Math.atan2(h, cell)
        )
    }
  }
}

export type Iron = 'spikes' | 'hoops' | 'cast'
/** Railings on their kerb between two points of the front. */
export function railing(k: Kit, f: Face, a: Vec2, b: Vec2, kind: Iron, kerb: { high: number; tint: string }) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [x, z] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
    [p, q] = [f.ground(...a), f.ground(...b)]
  k.at(x, (p + q) / 2, z, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    const roll = Math.atan2(q - p, w),
      brick = kerb.high > 0.3,
      top = kerb.high
    k.box(0, (top - 0.3) / 2, 0, w, top + 0.3, brick ? 0.23 : 0.2, kerb.tint, 0, 0, roll)
    if (brick) k.box(0, top + 0.01, 0, w, 0.07, 0.29, worn, 0, 0, roll)
    const high = kind === 'cast' ? 0.72 : 0.98,
      foot = top + (brick ? 0.05 : 0)
    const tilt = (u: number) => (u / w) * (q - p)
    const rail = (y: number, h = 0.03, d = 0.036) => k.box(0, foot + y, 0, w, h, d, iron, 0, 0, roll)
    rail(0.09)
    rail(high - (kind === 'hoops' ? 0.17 : 0.1))
    const bar = (u: number, h: number, d = 0.019) => k.box(u, foot + tilt(u) + h / 2, 0, d, h, d, iron)
    // A stout post at each end and every two metres.
    const posts = Math.max(1, Math.round(w / 2.2))
    for (let i = 0; i <= posts; i++) {
      const u = (i / posts - 0.5) * (w - 0.05)
      bar(u, high + 0.08, 0.042)
      k.cyl(u, foot + tilt(u) + high + 0.13, 0, 0, 0.034, 0.11, iron, 6)
    }
    if (kind === 'hoops') {
      // Pairs of bars meet in a hoop, with a finial between one pair and the next.
      const n = Math.max(1, Math.round(w / 0.3)),
        r = 0.066
      for (let i = 0; i < n; i++) {
        const u = ((i + 0.5) / n - 0.5) * w - 0.035,
          y = foot + tilt(u)
        for (const s of both) {
          bar(u + s * r, high - 0.05)
          k.box(u + s * r * 0.6, y + high - 0.015, 0, 0.09, 0.02, 0.019, iron, 0, 0, -s * 0.95)
        }
        k.box(u, y + high + 0.015, 0, 0.075, 0.02, 0.019, iron)
        bar(u + 0.145, high - 0.08)
        k.cyl(u + 0.145, y + high - 0.02, 0, 0, 0.034, 0.12, iron, 4)
      }
      return
    }
    const step = kind === 'cast' ? 0.115 : 0.128,
      n = Math.max(2, Math.round(w / step))
    if (kind === 'cast') {
      rail(high - 0.02, 0.05)
      rail(0.2, 0.024)
    }
    for (let i = 1; i < n; i++) {
      const u = (i / n - 0.5) * w
      bar(u, high - (kind === 'cast' ? 0.03 : 0.02))
      const y = foot + tilt(u)
      if (kind === 'spikes') k.cyl(u, y + high + 0.03, 0, 0, 0.023, 0.12, iron, 4)
      else {
        // Rings between the two rails at the top and the two at the foot.
        k.box(u + step / 2, y + high - 0.06, 0, 0.05, 0.05, 0.014, iron, 0, 0, Math.PI / 4)
        k.box(u + step / 2, y + 0.145, 0, 0.05, 0.05, 0.014, iron, 0, 0, Math.PI / 4)
      }
    }
  })
}

/** Two slates over a house, the ridge along the street. */
export type Roof = { eave: number; ridge: number; at: number; back: number; rear: number }
export function slopes(k: Kit, l: number, r: number, { eave, ridge, at, back, rear }: Roof, l2 = l, r2 = r) {
  const over = 0.24
  const drop = ((ridge - eave) / at) * over,
    fall = ((ridge - rear) / (back - at)) * over
  slope(k, slates, [l, eave - drop, over], [r, eave - drop, over], [r2, ridge, -at], [l2, ridge, -at])
  slope(
    k,
    slates,
    [r, rear - fall, -back - over],
    [l, rear - fall, -back - over],
    [l2, ridge, -at],
    [r2, ridge, -at]
  )
}
export const ridgeRoll = (k: Kit, l: number, r: number, y: number, z: number) =>
  k.box((l + r) / 2, y + 0.01, z, r - l, 0.1, 0.17, '#74787b')
/** Dark gutter on a boarded soffit. */
export function gutter(k: Kit, l: number, r: number, y: number) {
  k.box((l + r) / 2, y - 0.12, 0.09, r - l, 0.05, 0.2, '#3b3a37')
  k.box((l + r) / 2, y - 0.1, 0.225, r - l, 0.115, 0.12, '#262624')
}
export function downpipe(k: Kit, x: number, low: number, high: number) {
  k.cyl(x, (low + high) / 2, 0.075, 0.045, 0.045, high - low, iron, 8)
  for (let y = high - 1.4; y > low + 0.5; y -= 1.9) k.box(x, y, 0.05, 0.15, 0.06, 0.1, iron)
  k.box(x, high + 0.06, 0.13, 0.1, 0.14, 0.2, iron)
}

/** Stack along a party line: depth of its front and back, foot and top. Red pots stand in one row. */
export function stack(
  k: Kit,
  x: number,
  [front, back]: Vec2,
  low: number,
  high: number,
  count: number,
  tint: string,
  { w = 0.5, clay = 'matte:#b0573c', rows = 1 } = {}
) {
  const d = back - front,
    z = -(front + back) / 2
  shaft(k, x, z, w, d, low, high, tint)
  k.box(x, high + 0.02, z, w - 0.04, 0.05, d - 0.04, '#8d877b')
  const each = (d - 0.42) / Math.max(1, count - 1)
  for (let j = 0; j < rows; j++)
    pots(
      k,
      Array.from({ length: count }, (_, i) => [
        x + (j - (rows - 1) / 2) * 0.46,
        z + (i - (count - 1) / 2) * each,
      ]),
      high + 0.03,
      clay,
      0.55
    )
}

/** Tall lattice balcony of geometric bars in front of a sash. */
export function balcony(k: Kit, o: Hole) {
  const w = o.w + 0.14,
    h = 0.74,
    y = o.sill + 0.04,
    z = 0.21
  for (const v of [0.02, h]) k.box(o.x, y + v, z, w, 0.024, 0.024, iron)
  for (const s of both) {
    for (const v of [0.02, h]) k.box(o.x + (s * w) / 2, y + v, z / 2, 0.022, 0.022, z, iron)
    for (const v of [0.5, 0.36, 0.24]) k.box(o.x + s * w * v, y + h / 2, z, 0.014, h, 0.014, iron)
  }
  const line = (a: number, b: number, u: number, v: number) =>
    k.box(
      o.x + ((a + u) / 2) * w,
      y + ((b + v) / 2) * h,
      z,
      Math.hypot((u - a) * w, (v - b) * h),
      0.014,
      0.013,
      iron,
      0,
      0,
      Math.atan2((v - b) * h, (u - a) * w)
    )
  for (const s of both) {
    line(s * 0.24, 0, 0, 0.34)
    line(s * 0.24, 1, 0, 0.66)
    line(s * 0.24, 0.5, s * 0.08, 0.5)
    line(s * 0.08, 0.5, 0, 0.34)
    line(s * 0.08, 0.5, 0, 0.66)
    line(s * 0.36, 0.5, s * 0.24, 0.82)
    line(s * 0.36, 0.5, s * 0.24, 0.18)
    line(s * 0.36, 0.5, s * 0.5, 0.78)
    line(s * 0.36, 0.5, s * 0.5, 0.22)
  }
}
/** Iron shelf for window boxes, on two raking brackets under the sill. */
export function shelf(k: Kit, o: Hole) {
  const w = o.w + 0.26,
    y = o.sill - 0.17,
    d = 0.36
  for (const z of [0.05, 0.2, d]) k.box(o.x, y, z, w, 0.018, 0.022, iron)
  for (let i = 0; i <= 8; i++) k.box(o.x + (i / 8 - 0.5) * w, y, d / 2, 0.014, 0.014, d, iron)
  k.box(o.x, y + 0.13, d, w, 0.016, 0.016, iron)
  for (let i = 0; i <= 12; i++) k.box(o.x + (i / 12 - 0.5) * w, y + 0.065, d, 0.012, 0.13, 0.012, iron)
  for (const s of both) k.rod(o.x + s * w * 0.3, y - 0.3, 0.02, o.x + s * w * 0.3, y, d - 0.04, 0.011, iron, 5)
}

/** Flat-topped dormer standing just behind the gutter, with leaded cheeks. */
export function dormer(k: Kit, x: number, low: number, roof: Roof) {
  const w = 1.06,
    high = low + 1.12,
    z = -0.2,
    back = -((high - 0.05 - roof.eave) / (roof.ridge - roof.eave)) * roof.at
  k.box(x, (low + high) / 2 - 0.1, (z + back) / 2, w, high - low + 0.2, z - back, lead)
  k.box(x, high + 0.035, (z + back) / 2 + 0.05, w + 0.14, 0.07, z - back + 0.14, '#6f7376')
  for (const s of both)
    for (const t of [0.3, 0.6])
      k.box(x + s * (w / 2 + 0.01), (low + high) / 2, z + t * back, 0.02, high - low, 0.03, '#767a7d')
  k.at(x, 0, z, 0, () => {
    const h = high - low,
      y = (low + high) / 2
    k.box(0, y, 0.02, w, h, 0.05, white)
    panel(k, 0, y, 0.048, w - 0.18, h - 0.2, 'glass:#54626c', 1, 0.85)
    for (const s of both) panel(k, (s * (w - 0.18)) / 6, y, 0.053, 0.024, h - 0.2, white)
    k.box(0, y, 0.056, w - 0.16, 0.045, 0.03, white)
  })
}

// Mapped streets that bound the forecourts.
const streets = ['w53142667', 'w53245471']
let ways: Feature[] | undefined
/** Clear distance from a point to the back of the public footway. */
export function toFootway([x, z]: Vec2) {
  ways ??= region.roads.filter((f) => streets.includes(f.id))
  return Math.min(
    ...ways.map(
      (f) =>
        Math.sqrt(Math.min(...f.points.slice(1).map((q, i) => nearest(x, z, f.points[i], q)))) -
        roadWidth(f) / 2 -
        localFootway
    )
  )
}
/** Brick wall with a plain coping that follows the ground along a chain of map points. */
export function lowWall(k: Kit, level: number, points: Vec2[], high: number, thick: number, tint: string) {
  points.slice(1).forEach((b, i) => {
    const a = points[i],
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.max(1, Math.round(w / 3))
    for (let j = 0; j < n; j++) {
      const [p, q] = [j / n, (j + 1) / n].map((t): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
      const [y, v] = [p, q].map(([x, z]) => (k.scope === 'building' ? 0 : terrainHeight(x, z) - level))
      const run = w / n
      k.at((p[0] + q[0]) / 2, (y + v) / 2, (p[1] + q[1]) / 2, yawOf(a, b), () => {
        const roll = Math.atan2(v - y, run)
        k.box(0, high / 2 - 0.15, 0, run + thick * 0.4, high + 0.3, thick, tint, 0, 0, roll)
        k.box(0, high + 0.02, 0, run + thick * 0.4, 0.09, thick + 0.05, worn, 0, 0, roll)
      })
    }
  })
}
/** Ground laid over the grass, given in map metres. */
export function lay(k: Kit, ring: Vec2[], tint: string, y = -0.036) {
  if (k.scope === 'building') return
  const area = ring.reduce((sum, [x, z], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    return sum + z * u - x * v
  }, 0)
  terrain(k, () => k.convexGround(area < 0 ? ring.slice().reverse() : ring, y, tint))
}
/** Paving from distance v in front of a wall out to the footway. */
export function apron(k: Kit, { at }: Line, from: number, to: number, v: number, tint: string) {
  if (k.scope === 'building') return
  const n = Math.max(1, Math.ceil((to - from) / 2.2))
  const far = Array.from({ length: n + 1 }, (_, i) => {
    const u = from + ((to - from) * i) / n
    let d = v
    while (d < v + 6 && toFootway(at(u, d)) > -0.1) d += 0.05
    return [u, d] as Vec2
  })
  for (let i = 1; i <= n; i++) {
    const [[a, d], [b, e]] = [far[i - 1], far[i]]
    lay(k, [at(a, v), at(b, v), at(b, e), at(a, d)], tint)
  }
}

/** Round-headed opening with an iron or timber fan in it. */
export function arched(k: Kit, x: number, spring: number, r: number, depth: number, tint: string) {
  roundHead(k, x, spring, r, r, depth, tint, tint)
  archRing(k, x, spring, r, r, 0.23, 0.006, rubbed)
}
export type { Point }
