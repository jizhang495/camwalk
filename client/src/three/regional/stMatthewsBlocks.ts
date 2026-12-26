import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  door as leaf,
  eavesBoard,
  lights,
  onFront,
  opening,
  pipe,
  ridge,
  sill as ledge,
  slope,
  wall,
  type Bands,
  type Opening,
  type Site,
} from './gwydirParts'
import { coat, dim, sheet, type Coat } from './homeFinish'
import { carlowSteps } from './stMatthewsBlocksPlan'
import { garageDoor } from './placeParts'
import { lid } from './sturtonParts'

// The council housing west of St Matthew's Street: long two-storey blocks under level
// roofs, and the three-storey homes north of Norfolk Street that step back from each other.

// Steps and sills lie 12 mm over the brick floor of their opening, so that only one shows.
const over = (o: Opening): Opening => ({ ...o, low: o.low + 0.012 })
export const door = (k: Kit, o: Opening, look: Parameters<typeof leaf>[2]) => leaf(k, over(o), look)
export const sill = (k: Kit, o: Opening, tint: string, out?: number, high?: number, beside?: number) =>
  ledge(k, over(o), tint, out, high, beside)

const buff: Bands = [[99, coat('gault:#c2a468')]],
  black = '#232323',
  frame = '#e9e7e0'
const doors = ['#38506b', '#5b3a33', '#2f4b3f', '#7a2f2c', '#3b3d42', '#c7c2b4']

/** Level roof behind a dark metal edge. */
function flatTop(k: Kit, ring: Vec2[], y: number) {
  lid(k, ring, y - 0.06, { ...coat('felt:#77766f'), gain: 1 })
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length]
    const w = Math.hypot(q[0] - p[0], q[1] - p[1])
    k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, Math.atan2(p[1] - q[1], q[0] - p[0]), () => {
      k.box(0, y - 0.05, -0.03, w + 0.1, 0.2, 0.16, black)
      k.box(0, y - 0.24, 0.01, w, 0.18, 0.05, '#3a3733')
    })
  })
}
const upper = [2.98, 4.36] as const
/** Two homes that mirror each other, or one, in `w` metres of a wall from x. */
function openings(x: number, w: number, base: number, mirrored: boolean, face: 'front' | 'rear') {
  const at = (u: number) => (mirrored ? x + w - u : x + u)
  const wide = opening(at(w * 0.68), Math.min(2.3, w * 0.44), 0.98, 2.2, 0.1),
    way = opening(at(w * 0.22), 0.96, base, base + 2.1, 0.16),
    big = opening(at(w * 0.66), Math.min(2.4, w * 0.46), ...upper, 0.1),
    small = opening(at(w * 0.2), 0.95, ...upper, 0.1)
  return face === 'front' ? { wide, way, big, small } : { wide: { ...wide, low: 0.98 }, way, big, small }
}

/** One long side of a block: doors and windows below, a band of windows and dark boards above. */
export function councilSide(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  high: number,
  bays: number,
  { boards = true, first = 0 } = {}
) {
  const w = Math.hypot(q[0] - p[0], q[1] - p[1]),
    step = w / bays
  const dir: Vec2 = [(q[0] - p[0]) / w, (q[1] - p[1]) / w]
  const parts = Array.from({ length: bays }, (_, i) => {
    const x = (i + 0.5) * step
    // Half a metre in front of the wall.
    const base = s.grade(p[0] + dir[0] * x - dir[1] * 0.5, p[1] + dir[1] * x + dir[0] * 0.5) + 0.07
    return openings(i * step, step, base, (i + first) % 2 > 0, 'front')
  })
  wall(
    k,
    s,
    p,
    q,
    { tops: high - 0.1, bands: buff, ops: parts.flatMap((o) => [o.wide, o.way, o.big, o.small]) },
    () => {
      parts.forEach((o, i) => {
        lights(k, o.wide, { frame, parts: 3, transom: 1.86 })
        lights(k, o.big, { frame, parts: 3 })
        lights(k, o.small, { frame, parts: 1 })
        for (const v of [o.wide, o.big, o.small]) sill(k, v, '#b9b2a2', 0.05, 0.07)
        door(k, o.way, {
          paint: doors[(i * 3 + first) % doors.length],
          over: 0.36,
          kind: i % 3 ? 'glazed' : 'plain',
        })
        // Flat hood over the door.
        k.box(o.way.x, o.way.top + 0.14, 0.3, 1.6, 0.1, 0.64, '#6b655c')
        if (boards) {
          const [l, r] = [Math.min(o.small.x, o.big.x), Math.max(o.small.x, o.big.x)]
          const [from, to] = [
            l + (l === o.small.x ? o.small.w : o.big.w) / 2,
            r - (r === o.small.x ? o.small.w : o.big.w) / 2,
          ]
          if (to - from > 0.1) {
            k.box(
              (from + to) / 2,
              (upper[0] + upper[1]) / 2,
              0.012,
              to - from,
              upper[1] - upper[0],
              0.03,
              '#4b4238'
            )
            for (let y = upper[0] + 0.15; y < upper[1]; y += 0.15)
              sheet(k, from, to, y - 0.006, y + 0.006, 0.0285, '#2e2822')
          }
        }
        if (i % 2 === 0) pipe(k, i * step + 0.12, 0.05, high - 0.3, 0.07, black)
      })
    }
  )
}

/** Block with level roofs. Its first edge faces St Matthew's Street. */
export function councilBlock(k: Kit, site: Feature, name: string, bays: number, high = 5.42) {
  onFront(k, site, 1, (s) => {
    const ring = [1, 2, 3, 0].map((i) => s.ring[i])
    const [a, b, c, d] = ring
    councilSide(k, s, a, b, high, bays)
    councilSide(k, s, c, d, high, bays, { boards: false, first: 1 })
    endWall(k, s, b, c, high)
    endWall(k, s, d, a, high, name)
    flatTop(k, ring, high)
    for (let i = 0; i < bays; i += 2) {
      const x = ((i + 1) * s.width) / bays
      k.box(x, high + 0.22, -5, 0.9, 0.6, 0.7, '#6f6455')
    }
  })
}
/** Blank end with the name of the block on a small plate. */
function endWall(k: Kit, s: Site, p: Vec2, q: Vec2, high: number, name?: string) {
  wall(k, s, p, q, { tops: high - 0.1, bands: buff }, (w) => {
    k.box(w * 0.52, 2.18, 0.012, 0.22, 0.22, 0.03, '#8a5a3c')
    k.box(w * 0.4, 4.7, 0.04, 0.24, 0.16, 0.08, '#ecebe6')
    if (!name) return
    k.box(w - 0.85, 2.55, 0.018, 0.84, 0.18, 0.03, '#efeee8')
    k.sign(w - 0.85, 2.55, 0.036, 0.8, 0.15, name.toUpperCase(), '#efeee8', '#26282a', 0, {
      border: false,
      height: 0.62,
      weight: 600,
    })
  })
}

/** Carlow: the same block, with parts of both long sides standing forward. */
export function steppedBlock(k: Kit, site: Feature, name: string, high = 5.42) {
  onFront(k, site, 1, (s) => {
    const { front, rear } = carlowSteps(s.width, -s.ring[3][1])
    const line = [...front, ...rear]
    let n = 0
    line.forEach((p, i) => {
      const q = line[(i + 1) % line.length],
        w = Math.hypot(q[0] - p[0], q[1] - p[1])
      if (i === front.length - 1) return endWall(k, s, p, q, high)
      if (i === line.length - 1) return endWall(k, s, p, q, high, name)
      if (w < 1.7) return wall(k, s, p, q, { tops: high - 0.1, bands: buff })
      if (w < 5) return bay(k, s, p, q, high)
      councilSide(k, s, p, q, high, 2, { boards: i < front.length, first: n++ })
    })
    flatTop(k, line, high)
    for (const t of [0.17, 0.5, 0.83]) k.box(s.width * t, high + 0.22, -5, 0.9, 0.6, 0.7, '#6f6455')
  })
}
/** Part that stands forward, with one window on each floor. */
function bay(k: Kit, s: Site, p: Vec2, q: Vec2, high: number) {
  const w = Math.hypot(q[0] - p[0], q[1] - p[1])
  const wide = Math.min(1.7, w - 0.9)
  const ops: Opening[] = [opening(w / 2, wide, 1, 2.2, 0.1), opening(w / 2, wide, ...upper, 0.1)]
  wall(k, s, p, q, { tops: high - 0.1, bands: buff, ops }, () => {
    for (const o of ops) {
      lights(k, o, { frame, parts: 2 })
      sill(k, o, '#b9b2a2', 0.05, 0.07)
    }
  })
}

const garageBrick: Bands = [[99, coat('gault:#b79c69')]],
  garagePaints = ['#4f6a78', '#6f7d6a', '#e2dfd6', '#7a4a3f', '#4a5560', '#8d9298', '#d9d5c8']
/** Row of twenty garages under a felt roof. `edge` of the map carries the doors. */
export function garageRow(k: Kit, site: Feature, edge: number, high: number, first = 0) {
  const bays = 20
  onFront(k, site, edge, (s) => {
    const [p, q, r, t] = [0, 1, 2, 3].map((i) => s.ring[(edge + i) % 4])
    const w = s.width,
      step = w / bays,
      plain = { tops: high, bands: garageBrick }
    wall(k, s, p, q, plain, () => {
      for (let i = 0; i < bays; i++) {
        const x = (i + 0.5) * step
        const paint = garagePaints[((i + first) * 5 + (i >> 2)) % garagePaints.length]
        garageDoor(k, x, s.grade(x, 0.3) + 0.02, 2.2, paint, '#5b5148')
      }
    })
    wall(k, s, q, r, plain)
    wall(k, s, r, t, plain)
    wall(k, s, t, p, plain)
    // Felt roof over a dark board, a little forward over the doors.
    const roof: Vec2[] = [
      [p[0] - 0.08, 0.22],
      [q[0] + 0.08, 0.22],
      [r[0] + 0.08, r[1] - 0.08],
      [t[0] - 0.08, t[1] - 0.08],
    ]
    lid(k, roof, high + 0.12, coat('felt:#6c6b66'))
    k.box(w / 2, high + 0.03, 0.16, w + 0.16, 0.2, 0.14, '#3d3a36')
    k.box(w / 2, high + 0.03, r[1] - 0.02, w + 0.16, 0.2, 0.1, '#3d3a36')
    for (const x of [-0.03, w + 0.03]) k.box(x, high + 0.03, r[1] / 2 + 0.05, 0.1, 0.2, -r[1] + 0.25, '#3d3a36')
  })
}

const pale: Bands = [
    [0.3, coat('gault:#a6937a')],
    [99, coat('gault:#c6b08a')],
  ],
  tile = coat('concrete:#5a4b43'),
  brown = '#4b382c'

/** One of the homes north of Norfolk Street. `last` has its east side open to the garden. */
export function steppedHome(k: Kit, site: Feature, n: number, last = false) {
  onFront(k, site, 2, (s) => {
    const [a, b, c, d, e, f] = [2, 3, 4, 5, 0, 1].map((i) => s.ring[i])
    const w = s.width,
      deep = -(c[1] + d[1]) / 2,
      main = 6.9,
      eaves = 7.55,
      top = 9.7,
      low = 6.15,
      foot = 3.45
    const fall = (top - eaves) / (main / 2),
      back = (low - foot) / (deep - main)
    const y = (z: number) => (z > -main ? top - fall * Math.abs(-z - main / 2) : low + (z + main) * back)
    const flip = n % 2 > 0
    const at = (u: number) => (flip ? w - u : u)
    const base = s.grade(w / 2, 0.5) + 0.05
    // South front of three floors.
    const [wide, narrow] = [at(2.15), at(5.05)]
    const front = [
      opening(wide, 2.3, 0.75, 2.2, 0.11),
      opening(narrow, 0.95, base, base + 2.12, 0.18),
      ...[3.35, 5.9].flatMap((v) => [
        opening(wide, 1.75, v, v + 1.2, 0.11),
        opening(narrow, 0.9, v, v + 1.2, 0.11),
      ]),
    ]
    const dress = (o: Opening, i: number) => {
      lights(k, o, { frame: brown, parts: o.w > 1.5 ? 3 : 1 })
      sill(k, o, '#8a6a52', 0.05, 0.08)
      k.box(o.x, o.top + 0.11, 0.008, o.w + 0.3, 0.22, 0.02, i % 2 ? '#a98f68' : '#ab9069')
    }
    wall(k, s, a, b, { tops: eaves, bands: pale, ops: front }, () => {
      front.forEach((o, i) => {
        if (i === 1) {
          door(k, o, { paint: doors[(n + 1) % doors.length], frame: brown, kind: 'glazed' })
          k.box(o.x, o.top + 0.2, 0.38, 1.5, 0.12, 0.8, dim(brown, 1.2))
          for (const x of [-0.62, 0.62]) k.box(o.x + x, o.top + 0.05, 0.3, 0.07, 0.26, 0.6, brown)
        } else dress(o, i)
      })
      pipe(k, at(0.15), 0.05, eaves - 0.15, 0.07, black)
    })
    // The strip beside it stands farther back. At the west end it belongs to the low part alone.
    const strip = Math.hypot(f[0] - e[0], f[1] - e[1]),
      free = e[1] < 0.05 - main
    const slot = (free ? [3.4] : [3.4, 5.95]).map((v) => opening(strip / 2, 0.55, v, v + 1.1, 0.11))
    wall(k, s, e, f, { tops: y(e[1]) - 0.05, bands: pale, ops: slot }, () => slot.forEach(dress))
    // Long sides follow both roofs.
    const profile = (from: number, to: number): Vec2[] => {
      const zs = [from, -main / 2, -main + 0.001, -main - 0.001, to].filter(
        (z) => (z <= from && z >= to) || (z >= from && z <= to)
      )
      zs.sort((p, q) => (from > to ? q - p : p - q))
      return zs.map((z) => [Math.abs(z - from), y(z) - 0.04])
    }
    wall(k, s, f, a, {
      tops: free
        ? profile(f[1], 0)
        : [
            [0, y(f[1]) - 0.04],
            [-f[1], eaves - 0.02],
          ],
      bands: pale,
    })
    const lights2 = last ? [opening(2.3, 0.9, 3.4, 4.5), opening(9.6, 1.6, 1, 2.2)] : []
    wall(k, s, b, c, { tops: profile(b[1], c[1]), bands: pale, ops: lights2 }, () => lights2.forEach(dress))
    wall(k, s, d, e, { tops: profile(d[1], e[1]), bands: pale })
    // North side under the long low roof.
    const wn = Math.hypot(d[0] - c[0], d[1] - c[1])
    const step = s.grade(d[0] + wn / 2, -deep - 0.5) + 0.05
    const rear = [
      opening(1.7, 2.1, 1, 2.2, 0.11),
      opening(wn - 1.2, 0.95, step, step + 2.1, 0.16),
      opening(wn - 3.4, 1.3, 1, 2.2, 0.11),
    ]
    wall(k, s, c, d, { tops: foot - 0.04, bands: pale, ops: rear }, () =>
      rear.forEach((o, i) =>
        i === 1 ? door(k, o, { paint: '#6a4d38', frame: brown, kind: 'glazed' }) : dress(o, i)
      )
    )
    // Wall of the high part over the low roof.
    const high = [opening(wn * 0.3, 1.3, 6.55, 7.35, 0.1), opening(wn * 0.68, 0.8, 6.55, 7.35, 0.1)]
    const left = d[0] + (0.001 + (e[0] - d[0]) * ((deep - main) / (deep + e[1]))),
      right = b[0] + ((c[0] - b[0]) * main) / deep
    const end = free ? 0 : left
    wall(k, s, [right, -main], [end, -main], { base: low - 0.2, tops: eaves, bands: pale, ops: high }, () =>
      high.forEach(dress)
    )
    const roof = (l: number, r: number, from: number, paint: Coat) => {
      const m = -main / 2,
        o = 0.28
      if (from > m)
        slope(
          k,
          s,
          [
            [l, y(from) - o * fall, from + o],
            [r, y(from) - o * fall, from + o],
            [r, top, m],
            [l, top, m],
          ],
          paint,
          eaves
        )
      slope(
        k,
        s,
        [
          [l, eaves - o * fall, -main - o],
          [r, eaves - o * fall, -main - o],
          [r, top, m],
          [l, top, m],
        ],
        paint,
        eaves
      )
    }
    roof(-0.02, w + 0.02, 0, tile)
    if (!free) roof(e[0] - 0.02, -0.02, e[1], tile)
    ridge(k, [free ? -0.02 : e[0], top, -main / 2], [w, top, -main / 2], '#51443d', 0.1)
    slope(
      k,
      s,
      [
        [c[0], foot - 0.25 * back, -deep - 0.25],
        [d[0], foot - 0.25 * back, -deep - 0.25],
        [left, low, -main],
        [right, low, -main],
      ],
      tile,
      foot
    )
    const trim = { trim: brown, gutter: black }
    eavesBoard(k, a, b, eaves, { ...trim, out: 0.28, drop: 0.28 * fall })
    eavesBoard(k, [right, -main], [end, -main], eaves, { ...trim, out: 0.28, drop: 0.28 * fall })
    eavesBoard(k, c, d, foot, { ...trim, out: 0.25, drop: 0.25 * back })
  })
}
