import type { Feature, Vec2 } from '../../geo'
import { opening, panel, sheet, stroke, type Opening, type Point } from '../blocks/botolphMasonry'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import {
  chalk,
  dark,
  doorcase,
  eavesLine,
  gauged,
  lead,
  lowLight,
  sash,
  slate,
  step,
  steps,
} from './dollsCloseParts'
import { chimney, flagged, ridgeTiles, roof, type Section } from './earlStreetParts'
import { roundDoor, streetPlate } from './emmanuelRoadParts'
import { archRing, panelledDoor, roundHead } from './jesusLaneHouses'
import { scroll } from './johnsRow'
import { inscription } from './kingStreetEast'
import { brick, door, downpipe, groove, onFront, strip, wall, type Grade } from './parkerParts'
import { along, pave, shrub } from './placeParts'
import { bay, bed, bedAt, bedHigh, entry, shrubs, way } from './shortStreetPlan'
import { slope } from './wesleyCourt'

// 1 to 6 Short Street. Nos 1 to 4 are listed Grade II, about 1820, by Charles Humfrey for
// Doll's Close. Nos 5 and 6 were the Duke of Cambridge public house.
// https://www.britishlistedbuildings.co.uk/101068782-1-4-short-street-cambridge
// https://capturingcambridge.org/the-kite/short-street/short-street/ (both views of 2026)
// https://www.geograph.org.uk/photo/8226632 (Nos 1 to 3, 26 December 2025)
// https://www.geograph.org.uk/photo/8226631 (Nos 4 to 6, the same day)
// https://www.geograph.org.uk/photo/8226634 (the cut stone at No 3, the same day)
// https://www.geograph.org.uk/photo/709823 (No 1 and its bay, 22 February 2008)
// Openings are measured in those views, heights in the 2022 survey as well. No photograph
// shows the backs, so all of them are estimates.
const white = 'paintedStock:#efeee9',
  stone = 'stone:#d9cdb2',
  red = '#a1553d',
  buff = '#cdb083',
  smoke = '#8b8780',
  timber = 'enamel:#23262b'
const both = [-1, 1]
/** The eaves of Nos 1 to 5 run level, so all heights count from the pavement at No 1. */
const datum = 3.5
const E = 5.95,
  R = 7.15,
  low = { eaves: 5.78, ridge: 6.9 }
const lift = (site: Feature) => foundationLevel(site) - datum

type Kind = 'upper' | 'lower' | 'cellar' | 'door' | 'round' | 'arch' | 'twin' | 'blind' | 'over' | 'way'
type Hole = Opening & { kind: Kind; no?: number }
const hole = (kind: Kind, x: number, w: number, sill: number, head: number, depth = 0.12, no = 0): Hole => ({
  ...opening(x, w, sill, head, depth),
  kind,
  no,
})
type Plan = { w: number; L: number; R: number; dl: number; dr: number }

/** Rear corners in the frame of a front. Points: its right end, the rear corners from right to left, its left end. */
export function planOf([b, rr, rl, a]: Vec2[]): Plan {
  const yaw = yawOf(a, b),
    [c, s] = [Math.cos(yaw), Math.sin(yaw)],
    local = ([x, z]: Vec2): Vec2 => [(x - a[0]) * c - (z - a[1]) * s, (x - a[0]) * s + (z - a[1]) * c]
  const [l, r] = [local(rl), local(rr)]
  return { w: Math.hypot(b[0] - a[0], b[1] - a[1]), L: l[0], R: r[0], dl: -l[1], dr: -r[1] }
}

/** Two sashes side by side with a stout post between them. */
function twin(k: Kit, o: Opening, seed: number, arch?: string) {
  for (const s of both) sash(k, { ...o, x: o.x + (s * o.w) / 4, w: o.w / 2 + 0.02 }, seed + s)
  k.box(o.x, (o.sill + o.head) / 2, 0.07 - o.depth, 0.15, o.head - o.sill, 0.13, chalk)
  k.box(o.x, o.sill - 0.06, 0.05, o.w + 0.24, 0.1, 0.16, chalk)
  if (arch) gauged(k, o, arch)
}

/** Sash under a round head. The bars of the upper half run on into the arch. */
function roundSash(k: Kit, { x, w, sill, head, depth }: Opening) {
  const a = w / 2,
    spring = head - a,
    z = -depth,
    r = a - 0.02,
    meet = sill + (head - sill) * 0.5
  roundHead(k, x, spring, a, a, depth, white, chalk)
  panel(k, x, (sill + meet) / 2, z + 0.014, w - 0.06, meet - sill, 'glass:#3b444c', 1, 0.9)
  panel(k, x, (meet + spring) / 2, z + 0.034, w - 0.06, spring - meet, 'glass:#354153', 0.92, 0.8)
  const n = 14,
    at = (i: number, q = r, d = z + 0.034): Point => [
      x + q * Math.cos((i * Math.PI) / n),
      spring + q * Math.sin((i * Math.PI) / n),
      d,
    ]
  for (let i = 0; i < n; i++) {
    k.tri([x, spring, z + 0.034], at(i), at(i + 1), 'glass:#354153')
    // Each straight length laps over the next.
    const [p, q] = [at(i - 0.14, r - 0.028), at(i + 1.14, r - 0.028)]
    stroke(k, p[0], p[1], q[0], q[1], z + 0.062, 0.075, chalk)
  }
  for (const s of both) k.box(x + s * (a - 0.042), (sill + spring) / 2, z + 0.04, 0.086, spring - sill, 0.09, chalk)
  k.box(x, sill + 0.04, z + 0.04, w - 0.1, 0.09, 0.09, chalk)
  k.box(x, meet, z + 0.05, w - 0.12, 0.05, 0.07, chalk)
  for (const s of both) {
    const u = (s * (w - 0.12)) / 6,
      top = spring + Math.sqrt(r * r - u * u) - 0.05
    panel(k, x + u, (sill + meet) / 2, z + 0.028, 0.026, meet - sill, chalk)
    panel(k, x + u, (meet + top) / 2, z + 0.048, 0.026, top - meet, chalk)
  }
  for (const [y, d] of [
    [(sill + meet) / 2, 0.027],
    [(meet + spring) / 2 + 0.05, 0.047],
    [spring + 0.12, 0.047],
  ])
    panel(k, x, y, z + d, w - 0.1, 0.024, chalk)
  // Painted band round the opening, and its sill.
  archRing(k, x, spring, a, a, 0.11, 0.022, white)
  for (const s of both) k.box(x + s * (a + 0.055), (sill + spring) / 2, 0.011, 0.11, spring - sill, 0.022, white)
  k.box(x, sill - 0.06, 0.045 - depth / 2, w + 0.34, 0.11, 0.2 + depth, chalk)
}

/** Wide doorcase of No 1: panelled jambs, scrolled brackets and a flat hood with a lead top. */
function grandDoor(k: Kit, { x, w, sill: foot, head, depth }: Opening, ground: number, tint: string) {
  const z = -depth,
    half = w / 2,
    pier = 0.4,
    leaf = foot + 2.04
  for (const s of both) {
    const u = x + s * (half + pier / 2)
    k.box(u, (ground - 0.1 + head + 0.18) / 2, 0.04, pier, head + 0.28 - ground, 0.12, chalk)
    k.box(u, ground + 0.22, 0.055, pier + 0.05, 0.5, 0.15, chalk)
    for (const t of both) k.box(u + t * (pier / 2 - 0.05), (ground + head) / 2 + 0.1, 0.105, 0.03, 2, 0.016, chalk)
    scroll(k, u, head + 0.2, 0.62, 0.17, 0.24, chalk)
    // Jambs of the deep opening with three raised panels.
    const j = x + s * (half - 0.02)
    k.box(j, (foot + head) / 2, z / 2, 0.04, head - foot, depth, chalk)
    for (const [a, b] of [
      [0.1, 0.82],
      [0.94, 1.72],
      [1.84, 2.4],
    ])
      k.box(j - s * 0.024, foot + (a + b) / 2, z / 2 + 0.01, 0.014, b - a, depth - 0.16, '#e2dfd4')
  }
  k.box(x, head + 0.09, 0.02, w + 0.02, 0.18, 0.12, chalk)
  k.box(x, head + 0.235, 0.17, w + 2 * pier + 0.2, 0.07, 0.36, chalk)
  k.box(x, head + 0.305, 0.19, w + 2 * pier + 0.3, 0.07, 0.42, chalk)
  k.box(x, head + 0.365, 0.19, w + 2 * pier + 0.34, 0.05, 0.45, lead)
  // Leaf of four panels under a light with the painted number, seen in 2026.
  k.box(x, leaf + 0.03, z + 0.04, w - 0.08, 0.07, 0.1, chalk)
  k.sign(x, (leaf + 0.065 + head) / 2, z + 0.03, w - 0.08, head - leaf - 0.065, 'one', '#39444c', '#9fb2bb', 0, {
    font: 'Georgia,serif',
    height: 0.5,
    border: false,
    pixelsPerMetre: 420,
  })
  panelledDoor(
    k,
    x,
    foot + 0.1,
    w - 0.08,
    leaf - foot - 0.1,
    z + 0.01,
    'enamel:' + tint,
    [
      [0.06, 0.4],
      [0.5, 0.95],
    ],
    groove(tint)
  )
  k.box(x, foot + 0.05, z + 0.04, w - 0.06, 0.1, 0.05, '#1d2a30')
  k.box(x, foot - 0.04, z / 2 + 0.03, w - 0.02, 0.1, depth + 0.06, step)
}

type House = {
  tint: string
  arch?: string
  holes: (h: (abs: number) => number, foot: Grade) => Hole[]
  door: string
}
const houses: Record<string, House> = {
  // No 1, Causeway House.
  w303098368: {
    tint: 'stock:#ece7d4',
    door: '#6a9fba',
    holes: (h, grade) => [
      ...[2.51, 4.97, 7.4].map((x) => hole('upper', x, 0.9, h(4.2), h(5.53))),
      hole('lower', 2.27, 1.02, h(1.16), h(3.12)),
      hole('lower', 7.41, 1.02, h(1.16), h(3.12)),
      ...[2.55, 7.45].map((x) => hole('cellar', x, 0.88, grade(x, 0.2) + 0.12, grade(x, 0.2) + 0.46, 0.14)),
      hole('door', entry.x, 0.9, h(entry.floor), h(3.12), 0.38),
    ],
  },
  // No 2, the brownest brick of the row.
  w303098372: {
    tint: 'stock:#e6d6b8',
    door: '#1d1f21',
    holes: (h, grade) => [
      ...[0.62, 3.25].map((x) => hole('upper', x, 0.88, h(4.2), h(5.53))),
      hole('lower', 3.35, 1.02, h(1.18), h(3.12)),
      hole('cellar', 3.35, 0.88, grade(3.35, 0.2) + 0.1, grade(3.35, 0.2) + 0.54, 0.1),
      hole('door', 0.72, 0.84, h(0.52), h(2.7), 0.3),
    ],
  },
  // No 3, cleaned to a clear yellow.
  w303098373: {
    tint: 'stock:#fbf5d8',
    door: '#23424c',
    holes: (h, grade) => [
      ...[0.86, 3.48].map((x) => hole('upper', x, 0.88, h(4.2), h(5.53))),
      hole('lower', 3.52, 1.04, h(1.24), h(3.14)),
      hole('cellar', 3.55, 0.92, grade(3.55, 0.2) + 0.1, grade(3.55, 0.2) + 0.54, 0.1),
      hole('door', 0.95, 0.8, h(0.56), h(2.74), 0.3),
      hole('over', 0.93, 0.74, h(3.12), h(3.46), 0.12),
    ],
  },
  // Nos 4 and 5, painted white. The arched openings belonged to the public house.
  w303098374: {
    tint: white,
    arch: '',
    door: '#1e2022',
    holes: (h, grade) => [
      ...[0.93, 3.46, 6.05, 8.62].map((x) => hole('upper', x, 0.8, h(4.2), h(5.52))),
      hole('lower', 3.46, 0.84, h(1.3), h(3.14)),
      hole('cellar', 3.5, 0.86, grade(3.5, 0.2) + 0.06, grade(3.5, 0.2) + 0.42, 0.1),
      hole('door', 0.8, 0.82, h(0.46), h(2.72), 0.26),
      hole('round', 6.29, 0.94, grade(6.29, 0.2) + 0.06, h(2.87), 0.24),
      hole('arch', 7.97, 1.02, h(1.5), h(3.18), 0.14),
      hole('arch', 9.6, 1.02, h(1.5), h(3.18), 0.14),
    ],
  },
  // No 6, lower than the rest, with the way to the yards at its south end.
  w303098376: {
    tint: white,
    arch: '',
    door: '#1e2022',
    holes: (h, grade) => [
      hole('blind', 0.63, 0.66, h(4.14), h(5.42), 0.05),
      hole('blind', 5.22, 0.5, h(4.14), h(5.42), 0.05),
      hole('twin', 2.95, 1.5, h(4.14), h(5.4)),
      hole('twin', 3.02, 2.02, h(1.52), h(2.96)),
      hole('door', 0.66, 0.8, grade(0.66, 0.2) + 0.16, h(2.5), 0.14),
      hole('way', (way.l + way.r) / 2, way.r - way.l, grade(way.l, 0) - 0.3, grade(way.l, 0) + way.crown, 0.36),
    ],
  },
}

/** What stands in the openings of a front. X counts from the middle of the wall. */
function fill(k: Kit, o: Hole, house: House, ground: number, wallTint: string) {
  const arch = house.arch ?? 'stock:#e3dabb'
  const seed = Math.round(o.x * 3 + o.sill)
  if (o.kind === 'upper' || o.kind === 'lower') {
    sash(k, o, seed)
    if (arch) gauged(k, o, arch)
  } else if (o.kind === 'cellar') {
    lowLight(k, o)
    if (arch) gauged(k, { ...o, w: o.w - 0.1 }, arch)
  } else if (o.kind === 'twin') twin(k, o, seed)
  else if (o.kind === 'blind') panel(k, o.x, (o.sill + o.head) / 2, -o.depth, o.w, o.head - o.sill, wallTint, 0.98, 0.86)
  else if (o.kind === 'over') {
    panel(k, o.x, (o.sill + o.head) / 2, 0.02 - o.depth, o.w, o.head - o.sill, 'glass:#2c3337', 0.9, 0.6)
    for (const s of both) {
      k.box(o.x + s * (o.w / 2 - 0.035), (o.sill + o.head) / 2, 0.05 - o.depth, 0.07, o.head - o.sill, 0.08, chalk)
      k.box(o.x, (o.sill + o.head) / 2 + s * (o.head - o.sill - 0.06) * 0.5, 0.05 - o.depth, o.w - 0.1, 0.06, 0.08, chalk)
    }
  } else if (o.kind === 'arch') roundSash(k, o)
  else if (o.kind === 'round')
    roundDoor(k, o.x, o.sill, {
      a: o.w / 2,
      spring: o.head - o.w / 2,
      depth: o.depth,
      wall: wallTint,
      lining: chalk,
      ring: wallTint,
      wide: 0.1,
      relief: 0.02,
      tint: 'enamel:' + house.door,
      ribs: 3,
      groove: '#0e0f10',
    })
  else if (o.kind === 'door') {
    if (o.w > 0.88) return grandDoor(k, o, ground, house.door)
    doorcase(k, o, house.door, { hood: house.arch === '' ? 0.12 : 0.2 })
    // Panelled jambs, white like the case.
    if (o.depth > 0.2)
      for (const s of both)
        for (const [a, b] of [
          [0.1, 0.75],
          [0.88, 1.45],
          [1.58, 2],
        ])
          k.box(o.x + s * (o.w / 2 - 0.048), o.sill + (a + b) / 2, -o.depth / 2, 0.012, b - a, o.depth - 0.12, '#e2dfd4')
  }
}

/** Bracket of wrought iron that once held the sign of the Duke of Cambridge. */
function signBracket(k: Kit, x: number, y: number) {
  const iron = 'metal:#232526'
  k.box(x, y, 0.02, 0.05, 0.98, 0.03, iron)
  k.rod(x, y + 0.2, 0.03, x, y + 0.2, 1.42, 0.016, iron, 6)
  k.rod(x, y - 0.42, 0.03, x, y + 0.18, 1.05, 0.013, iron, 6)
  k.rod(x, y + 0.48, 0.03, x, y + 0.22, 0.95, 0.01, iron, 6)
  // Scrolls and a flower between the bars.
  const ring = (z: number, v: number, r: number, turns = 1, n = 9) => {
    for (let i = 0; i < n * turns; i++) {
      const [a, b] = [i, i + 1].map((j) => (j / n) * 2 * Math.PI),
        q = (j: number) => r * (1 - (0.55 * j) / (n * turns))
      k.rod(x, v + q(i) * Math.sin(a), z + q(i) * Math.cos(a), x, v + q(i + 1) * Math.sin(b), z + q(i + 1) * Math.cos(b), 0.009, iron, 4)
    }
  }
  ring(0.3, y + 0.02, 0.15, 1.5)
  ring(0.68, y + 0.08, 0.1, 1.5)
  ring(1.36, y + 0.12, 0.07, 1.5)
  for (let i = 0; i < 5; i++) {
    const t = (i / 5) * 2 * Math.PI
    k.ball(x, y + 0.36 + 0.06 * Math.sin(t), 0.45 + 0.06 * Math.cos(t), 0.014, 0.036, 0.036, iron)
  }
  k.ball(x, y + 0.36, 0.45, 0.022, 0.026, 0.026, iron)
}

/** Reliefs on the painted walls of Nos 4 to 6. */
function mouldings(k: Kit, id: string, w: number, h: (abs: number) => number, base: number) {
  const line = (x: number, y: number, wide: number, high: number, out = 0.022) =>
    k.box(x, y, out / 2 - 0.004, wide, high, out + 0.008, white)
  if (id === 'w303098374') {
    const part = 5.2
    line(part / 2, h(4.03), part, 0.085, 0.032)
    line(part, (base + h(E - 0.1)) / 2, 0.06, h(E - 0.1) - base, 0.034)
    line(w - 0.16, (base + h(E - 0.1)) / 2, 0.32, h(E - 0.1) - base, 0.03)
    // String over the arches, and the frame of the old signboard above it.
    line((part + w) / 2, h(3.42), w - part, 0.075, 0.04)
    const [l, r, a, b] = [part + 0.2, w - 0.52, h(3.53), h(4.05)]
    for (const y of [a, b]) line((l + r) / 2, y, r - l, 0.035)
    for (const x of [l, r]) line(x, (a + b) / 2, 0.035, b - a)
    for (const x of [7.35, 9.78]) line(x, h(4.86), 0.03, 1.4, 0.016)
    signBracket(k, 9.78, h(5.22))
    return
  }
  line(w / 2, h(4), w, 0.075, 0.034)
  line(w / 2, h(3.55), w, 0.065, 0.034)
  // Raised line over the wide window.
  line(3.02, h(3.24), 2.6, 0.03, 0.018)
  for (const s of both) line(3.02 + s * 1.3, h(2.9), 0.03, 0.68, 0.018)
  // Hood on two brackets over the door, with a mossy lead top.
  k.box(0.56, h(2.72), 0.3, 1.24, 0.11, 0.62, chalk)
  slope(k, 'matte:#77765f', [-0.1, h(2.77), 0.66], [1.22, h(2.77), 0.66], [1.22, h(2.95), 0], [-0.1, h(2.95), 0])
  for (const s of both) {
    const x = 0.56 + s * 0.66
    k.tri([x, h(2.77), 0.66], [x, h(2.95), 0], [x, h(2.77), 0], '#6c6b58')
    k.box(0.62 + s * 0.52, h(2.6), 0.16, 0.06, 0.24, 0.3, chalk, 0.5)
  }
}

/** Canted bay of No 1, two storeys of sashes between painted boards. `at` is its middle. */
function cantedBay(k: Kit, at: number, h: (abs: number) => number) {
  const { half, front, out } = bay
  const faces = (o: number): [Vec2, Vec2][] => [
    [[at - half - o, 0], [at - front - o * 0.5, out + o]],
    [[at - front - o * 0.5, out + o], [at + front + o * 0.5, out + o]],
    [[at + front + o * 0.5, out + o], [at + half + o, 0]],
  ]
  const foot = h(0.44),
    top = h(5.62)
  const windows: Vec2[] = [
    [h(1.3), h(3.1)],
    [h(3.66), h(5.36)],
  ]
  faces(0).forEach(([a, b], i) =>
    wall(k, a, b, (w) => {
      const parts: Vec2[] = [
        [foot, windows[0][0]],
        [windows[0][1], windows[1][0]],
        [windows[1][1], top],
      ]
      for (const [p, q] of parts) panel(k, 0, (p + q) / 2, 0, w, q - p, chalk, 0.95, 1)
      windows.forEach(([sill, head], j) => {
        const o = opening(0, w - 0.14, sill, head, 0.05)
        sash(k, o, i + j, i === 1 ? 3 : 2, 2)
        for (const s of both) k.box((s * (w - 0.07)) / 2, (sill + head) / 2, 0, 0.12, head - sill, 0.1, chalk)
        k.box(0, sill - 0.06, 0.045, w + 0.07, 0.09, 0.14, chalk)
        k.box(0, head + 0.05, 0.03, w + 0.04, 0.09, 0.1, chalk)
      })
      // Board between the storeys with a fine line at its head.
      k.box(0, h(3.5), 0.02, w + 0.03, 0.04, 0.07, chalk)
      k.box(0, h(3.24), 0.016, w + 0.03, 0.04, 0.05, chalk)
      k.box(0, top - 0.02, 0.06, w + 0.1, 0.12, 0.2, chalk)
    })
  )
  // The foot hangs clear of the bed.
  const ring: Vec2[] = [faces(0)[0][0], faces(0)[0][1], faces(0)[2][0], faces(0)[2][1]]
  sheet(k, [ring[3][0], foot, 0], [ring[2][0], foot, ring[2][1]], [ring[1][0], foot, ring[1][1]], [ring[0][0], foot, 0], '#77756e')
  for (const [a, b] of faces(0.14))
    slope(k, lead, [a[0], top + 0.05, a[1]], [b[0], top + 0.05, b[1]], [at, top + 0.27, 0.01])
}

/** The side to Midsummer Common: a pediment over a wide arch with the bay in it. */
function northWall(k: Kit, { L, dl }: Plan, base: number, eaves: number, h: (abs: number) => number, tint: string) {
  wall(k, [L, -dl], [0, 0], (w) => {
    const c = w / 2 - bay.from,
      a = 1.52,
      crown = h(5.62),
      rise = 0.62,
      deep = 0.12
    brick(k, [-w / 2, 0], [w / 2, 0], base, eaves, tint, [opening(c + w / 2, 2 * a, h(0.05), crown, deep)], (o) => {
      panel(k, o.x, (o.sill + o.head) / 2, -deep, o.w, o.head - o.sill, tint, 0.8, 0.7)
      roundHead(k, o.x, crown - rise, a, rise, deep, tint, tint)
      archRing(k, o.x, crown - rise, a, rise, 0.24, 0.006, 'stock:#e3dabb')
    }, tint)
    cantedBay(k, c, h)
    // Pier at the corner, with the stone that names the house.
    strip(k, w / 2 - 0.25, 0.62, 0.06, base, h(5.86), tint)
    k.box(w / 2 - 0.25, h(3.4), 0.04, 0.63, 0.29, 0.08, stone)
    inscription(k, w / 2 - 0.25, h(3.4), 0.084, 0.56, 0.25, '#4b463b', '#cdbf9f', [['CAUSEWAY'], ['HOUSE']])
    // Thin stone course at the foot of the pediment.
    k.box(w / 2 - 2.4, h(5.93), 0.03, 4.8, 0.07, 0.1, stone)
    k.box(w / 2 - 0.25, h(5.9), 0.07, 0.68, 0.1, 0.16, stone)
  })
}

export function shortStreetHouse(k: Kit, site: Feature) {
  const p = site.points,
    house = houses[site.id],
    plan = planOf(site.points),
    end = site.id === 'w303098376',
    first = site.id === 'w303098368',
    painted = house.tint === white
  const down = lift(site),
    h = (abs: number) => abs - down
  const top = h(end ? low.eaves : E),
    ridge = h(end ? low.ridge : R),
    { w, L, R: right, dl, dr } = plan,
    back = 2.3
  flagged(k, p[3], p[0], ['w1039398667', 'w3986766', ...(first ? ['w1558096033'] : [])], [0.5, 0.3])
  onFront(k, site, 3, (_, base, grade) => {
    const holes = house.holes(h, grade)
    brick(k, [0, 0], [w, 0], base, top, house.tint, holes, (o) => {
      const cut = o as Hole,
        x = cut.x + w / 2
      if (cut.kind !== 'way') return fill(k, cut, house, grade(x, 0.25), house.tint)
      const a = cut.w / 2,
        rise = way.crown - way.spring
      roundHead(k, cut.x, cut.head - rise, a, rise, cut.depth, white, white)
      archRing(k, cut.x, cut.head - rise, a - 0.001, rise, 0.1, 0.012, white)
    }, chalk)
    for (const o of holes) {
      if (o.kind !== 'door') continue
      const ground = grade(o.x, 0.35)
      steps(k, o.x, o.sill - 0.02, ground, first ? 1 : o.w + 0.34)
    }
    if (!painted) {
      // Course of brick that stands out below the upper windows.
      const from = first ? 0.92 : 0
      k.box((from + w) / 2, h(4.03), 0.014, w - from, 0.085, 0.045, house.tint)
      k.box((from + w) / 2, h(3.95), 0.008, w - from, 0.075, 0.022, house.tint)
    } else mouldings(k, site.id, w, h, base)

    // Roof, with the party walls that show over a lower neighbour.
    const last = Math.max(dl, dr)
    const section: Section = first
      ? [
          [0, top, slate],
          [back, ridge, slate],
          [4.75, h(6.38), slate],
          [last, h(6.64), slate],
        ]
      : [
          [0, top, slate],
          [back, ridge, slate],
          [last, h(end ? 5.36 : 5.5), slate],
        ]
    const rear = section[section.length - 1][1]
    roof(k, { l: 0, r: w, L, R: right, dl, dr }, section, house.tint, {
      near: 0.2,
      rear: first ? 0.05 : 0.16,
      ends: first ? [top, 4.4] : [4.4, 4.4],
    })
    ridgeTiles(k, first ? 0.1 : 0, w, back, ridge)
    eavesLine(k, first ? 0.1 : 0, w, top, '#2c2b29', 0.16)

    // Back, with plain windows over a door to the yard. Another house covers most of the back of No 1.
    const wide = Math.hypot(right - L, dr - dl)
    const g = (x: number) => grade(right - (x / wide) * (right - L), -dr - 0.4) + 0.08
    const pairs = first ? [1.3] : site.id === 'w303098374' ? [1.3, 3.9, 6.6, 9.2] : end ? [1.9, 4.6] : [1.2, 3.8]
    const rears: Hole[] = pairs.flatMap((x, i) => [
      hole('upper', x, 0.88, h(3.72), h(5.02), 0.1),
      first || i % 2
        ? hole('door', x, 0.86, g(x), g(x) + 2.05, 0.1)
        : hole('lower', x, 0.95, g(x) + 0.85, g(x) + 2.2, 0.1),
    ])
    const paint = painted ? 'stock:#e4dfcb' : house.tint,
      // The way under No. 6 leaves an open corner with brickwork over it.
      open = end ? way.r - way.l : 0,
      turn: Vec2 = [right - (open / wide) * (right - L), -dr + (open / wide) * (dr - dl)]
    brick(k, turn, [L, -dl], base, rear, paint, rears.map((o) => ({ ...o, x: o.x - open })), (o) => {
      const cut = o as Hole
      if (cut.kind === 'door') door(k, cut, 'enamel:#4c574f', { light: 0.02, bars: 1, frame: chalk })
      else sash(k, cut, Math.round(cut.x))
    }, chalk)
    if (end) brick(k, [right, -dr], turn, g(0.5) + way.crown, rear, paint)
    k.box((L + right) / 2, rear - 0.07, -last - (first ? 0.06 : 0.17), w, 0.1, 0.1, dark)

    if (first) {
      northWall(k, plan, base, top, h, house.tint)
      // Stone coping up both slopes of the pediment, and along the lower part.
      const line: Vec2[] = [
        [-0.1, top + 0.02],
        [back, ridge + 0.03],
        [4.75, h(6.42)],
        [last, h(6.68)],
      ]
      for (let i = 1; i < line.length; i++) {
        const [[a, y], [b, v]] = [line[i - 1], line[i]],
          m = (a + b) / 2
        k.at((L * m) / dl, (y + v) / 2, -m, Math.PI / 2, () =>
          k.box(0, 0.02, 0.07, Math.hypot(b - a, v - y) + 0.03, 0.075, 0.24, stone, 0, 0, Math.atan2(v - y, b - a))
        )
      }
      strip(k, 0.45, 0.94, 0.06, base, h(5.86), house.tint)
      k.box(0.43, h(3.4), 0.04, 0.97, 0.29, 0.08, stone)
      k.box(0.43, h(5.9), 0.07, 1, 0.1, 0.16, stone)
      // Name of the street on a plate beside the pipe. https://www.geograph.org.uk/photo/709823
      streetPlate(k, 1.55, h(4.28), 0.92, 'Short Street')
      downpipe(k, 0.99, 0, grade(1, 0.2), top - 0.08, dark)
      chimney(k, 3.85, back, [0.7, 1.1], ridge - 0.7, ridge + 1.25, [red, red, smoke], 'stock:#a59b86', 0.62)
      chimney(k, 8.3, back, [0.7, 1.15], ridge - 0.7, ridge + 1.2, [red, red, red], 'stock:#a59b86', 0.62)
    }
    if (site.id === 'w303098372') {
      downpipe(k, 0.02, 0, grade(0.1, 0.2), top - 0.08, dark)
      chimney(k, w - 0.05, back + 0.1, [0.66, 1.55], ridge - 0.7, ridge + 0.9, [red, red, buff, buff, buff, buff], 'stock:#b3a78c', 0.5)
    }
    if (site.id === 'w303098373') {
      // Stone cut with the name of the street, over the small light.
      const y = h(3.66)
      k.box(0.93, y, 0.006, 0.98, 0.27, 0.05, 'stone:#c6b393')
      inscription(k, 0.93, y, 0.034, 0.9, 0.19, '#463d31', '#bda988', [['SHORT · STREET.']])
      for (const s of both) {
        k.box(0.93, y + s * 0.112, 0.035, 0.94, 0.02, 0.014, 'stone:#d3c2a4')
        k.box(0.93 + s * 0.462, y, 0.035, 0.02, 0.24, 0.014, 'stone:#d3c2a4')
      }
      // White rails before the basement light.
      const x = 3.55,
        f = grade(x, 0.2)
      for (let i = 0; i < 4; i++) k.rod(x - 0.52, f + 0.1 + i * 0.15, 0.15, x + 0.52, f + 0.1 + i * 0.15, 0.15, 0.011, chalk, 5)
      for (const s of both) {
        k.box(x + s * 0.5, f + 0.32, 0.15, 0.022, 0.56, 0.022, chalk)
        k.box(x + s * 0.5, f + 0.5, 0.07, 0.02, 0.02, 0.16, chalk)
      }
      downpipe(k, w - 0.1, 0, grade(w - 0.1, 0.2), top - 0.08, dark)
      chimney(k, w - 0.05, back + 0.1, [0.66, 1.5], ridge - 0.7, ridge + 1.05, ['#a8623f', smoke, red, red, smoke], 'stock:#b3a78c', 0.52)
    }
    if (site.id === 'w303098374') {
      downpipe(k, 1.42, 0, grade(1.4, 0.2), top - 0.08, dark)
      chimney(k, 5.15, back + 0.1, [0.7, 1.45], ridge - 0.7, ridge + 0.95, [red, red, red, red, red], 'stock:#c2b492', 0.52)
      chimney(k, w - 0.12, back + 0.1, [0.72, 1.4], ridge - 0.8, ridge + 0.95, [red, '#a8623f', buff, buff], 'stock:#c2b492', 0.6)
    }
    if (end) {
      downpipe(k, 0.08, 0, grade(0.1, 0.2), top + 0.1, dark)
      passage(k, turn, dr, base, grade)
    }
  })
  if (first) shortStreetBed(k)
  // Flags from the arch to the lane. The map's path ends at the wall beside it.
  if (end && k.scope !== 'building')
    pave(k, [[677.9, -372], [680.4, -372.5], [682.8, -373.4], [682.4, -375.7], [677.5, -375.7]], -0.03, 'pavement:#b5afa4') // prettier-ignore
  return true
}

/** The covered way to the yards. The wall of No 7 closes its south side. */
function passage(k: Kit, corner: Vec2, deep: number, base: number, grade: Grade) {
  const { l, r, crown } = way,
    ceiling = grade(l, 0) + crown,
    mid = (l + r) / 2
  brick(k, [l, -0.3], corner, base, ceiling + 0.02, 'stock:#c9c4b4')
  k.box(mid, ceiling + 0.04, -deep / 2 - 0.15, r - l + 0.06, 0.05, deep - 0.3, '#77726a')
  terrain(k, () => {
    const n = 5,
      [a, b, y] = [l - 0.02, r + 0.05, -0.03]
    for (let i = 0; i < n; i++) {
      const [p, q] = [0.1 - (i / n) * (deep + 0.6), 0.1 - ((i + 1) / n) * (deep + 0.6)]
      k.tri([a, y, p], [b, y, p], [b, y, q], 'pavement:#a9a49a')
      k.tri([a, y, p], [b, y, q], [a, y, q], 'pavement:#a9a49a')
    }
  })
}

/** Rails and shrubs before the bay. The rails of 2 Maids' Causeway end at the same post. */
function shortStreetBed(k: Kit) {
  if (k.scope === 'building') return
  pave(k, [...bed.map(([x, z]) => bedAt(x, z)), bedAt(bed[0][0], 0.02)], 0.012, 'aggregate:#6d5441')
  const line = bed.map(([x, z]) => bedAt(x, z))
  line.slice(1).forEach((b, i) =>
    along(k, [line[i], b], 1.5, (size, _, last) => {
      for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, bedHigh / 2, 0, 0.09, bedHigh + 0.08, 0.09, timber)
      for (const y of [0.24, 0.5, 0.76]) k.box(0, y, 0.02, size, 0.13, 0.03, timber)
    })
  )
  for (const [x, z, , high] of shrubs) {
    const [u, v] = bedAt(x, z)
    shrub(k, u, v, high / 0.95, ['#6f8a45', '#4f7038', '#5d7f45'][Math.round(Math.abs(x * 3)) % 3])
  }
}
