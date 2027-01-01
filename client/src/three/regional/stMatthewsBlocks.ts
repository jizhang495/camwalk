import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  along,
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
import { coat, sheet, type Coat } from './homeFinish'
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
  tile = coat('concrete:#5c5a59'),
  brown = '#4b382c'

// Mr Ignavy's April 2026 view across Norfolk Street shows a full-height
// blank brick bay, with the balcony and upper windows grouped on the right.
// The narrow stack of windows beside it is in the next outline's west strip.
// https://www.geograph.org.uk/photo/8298170
const paradeBrick: Bands = [[99, coat('gault:#8e754f:#8d7e66:0.96')]]
const whiteFrame = '#ebe9e2'
function balcony(k: Kit, s: Site, houseNumber: number, eaves: number) {
  const [a, b] = [s.ring[2], s.ring[3]]
  const x = 4.492,
    w = 1.933,
    l = x - w / 2
  const lower = opening(x, w, 3.155, 5.129, 0.955, '#d7d2c3')
  const upper = opening(x, w, 5.305, 7.29, 0.312, '#d7d2c3')
  wall(k, s, a, b, { base: 3.08, tops: eaves, bands: paradeBrick, ops: [lower, upper] })
  lights(k, lower, {
    frame: whiteFrame,
    parts: 2,
    glass: houseNumber === 12 ? 'glass:#354147' : 'glass:#4e5354',
  })
  lights(k, upper, {
    frame: whiteFrame,
    parts: 2,
    transom: 6.248,
    glass: houseNumber === 8 ? 'glass:#848482' : 'glass:#66747a',
  })
  k.box(x, 5.215, -0.132, w + 0.024, 0.189, 0.369, whiteFrame)
  k.box(x, 3.103, -0.361, w + 0.175, 0.166, 1.025, '#95887a')
  k.box(x, 4.123, 0.055, w, 0.032, 0.042, whiteFrame)
  k.box(x, 3.205, 0.055, w, 0.039, 0.042, black)
  for (let j = 0; j <= 13; j++)
    k.box(l + 0.025 + (j * (w - 0.05)) / 13, 3.66, 0.055, 0.019, 0.926, 0.021, whiteFrame)
  // Rush screens, hanging pots and small dishes distinguish the first three homes.
  if (houseNumber === 4 || houseNumber === 12) {
    const y = houseNumber === 4 ? 3.71 : 3.61
    k.box(x, y, -0.007, w - 0.062, 0.847, 0.035, '#756557')
    for (let j = 0; j < 38; j++)
      k.box(l + 0.063 + j * 0.049, y, 0.017, 0.014, 0.863, 0.014, j % 3 ? '#94816a' : '#aa9577')
  }
  if (houseNumber === 12)
    for (let i = 0; i < 7; i++) {
      const u = x + (i - 3) * 0.177
      k.box(u, 4.083, 0.115, 0.014, 0.105, 0.124, whiteFrame)
      k.cyl(u, 4.013, 0.154, 0.067, 0.048, 0.118, ['#a57078', '#46657c', '#7a9b97', '#cbba99'][i % 4], 7)
    }
  if (houseNumber === 8)
    for (const u of [x - 0.636, x + 0.53]) {
      k.box(u, 3.551, -0.28, 0.41, 0.74, 0.276, '#6c5546')
      for (let i = 0; i < 5; i++)
        k.box(
          u + (i - 2) * 0.074,
          3.987,
          -0.28,
          0.084,
          0.292,
          0.158,
          i % 2 ? '#61734b' : '#7d8454',
          0,
          0,
          (i - 2) * 0.25
        )
    }
  pipe(k, l - 0.027, 3.166, eaves - 0.191, 0.066, black)
  k.rod(l - 0.027, eaves - 0.2, 0.066, l - 0.027, eaves - 0.115, 0.197, 0.042, black, 6)
  for (const [u, y] of houseNumber === 12
    ? [
        [1.09, 3.9],
        [3.806, 5.48],
      ]
    : houseNumber === 16
      ? [[0.67, 3.635]]
      : []) {
    k.rod(u, y, 0.018, u, y - 0.083, 0.247, 0.023, black, 5)
    k.cyl(u, y, 0.262, 0.222, 0.204, 0.042, 'metal:#787574', 13, 1.118, -0.119)
    k.rod(u, y - 0.121, 0.272, u - 0.054, y - 0.032, 0.504, 0.018, black, 5)
    k.rod(u, y, 0.035, u + 0.044, y > 5 ? 5.245 : 3.061, 0.033, 0.009, black, 4)
  }
}

/** Stepped shops and maisonettes on the north side of Norfolk Street. */
export function steppedHome(k: Kit, site: Feature, houseNumber: number, shop: (k: Kit, s: Site) => void) {
  onFront(k, site, 2, (s) => {
    const [a, b, c, d, e, f] = [2, 3, 4, 5, 0, 1].map((i) => s.ring[i])
    const w = s.width,
      deep = -(c[1] + d[1]) / 2,
      main = 6.9,
      eaves = 7.63,
      // The ridge only just clears No. 12's gutter from the far pavement.
      top = 9.09,
      low = 6.15,
      foot = 3.45
    const fall = (top - eaves) / (main / 2),
      back = (low - foot) / (deep - main)
    const y = (z: number) => (z > -main ? top - fall * Math.abs(-z - main / 2) : low + (z + main) * back)
    const free = houseNumber === 4,
      last = houseNumber === 24
    const raised = 3.08
    const dress = (o: Opening, i: number) => {
      lights(k, o, { frame: brown, parts: o.w > 1.5 ? 3 : 1 })
      sill(k, o, '#8a6a52', 0.05, 0.08)
      k.box(o.x, o.top + 0.11, 0.008, o.w + 0.3, 0.22, 0.02, i % 2 ? '#a98f68' : '#ab9069')
    }
    shop(k, s)
    balcony(k, s, houseNumber, eaves)
    const strip = Math.hypot(f[0] - e[0], f[1] - e[1])
    if (free) {
      const o = opening(strip / 2, 0.55, 3.4, 4.5)
      wall(k, s, e, f, { tops: y(e[1]) - 0.05, bands: pale, ops: [o] }, () => dress(o, 0))
    } else {
      const slot = [opening(strip / 2, strip - 0.34, 3.27, 5.13), opening(strip / 2, strip - 0.34, 5.305, 7.29)]
      wall(k, s, e, f, { base: raised, tops: eaves, bands: paradeBrick, ops: slot }, () => {
        for (const o of slot) {
          lights(k, o, { frame: whiteFrame, parts: 1, transom: (o.top + o.low) / 2 })
          sill(k, o, whiteFrame, 0.031, 0.092, 0.029)
        }
      })
    }
    // Follow the two roof planes. Leave a clear walk under each shoulder
    // between the painted shop piers and the outer brick supports.
    const profile = (from: number, to: number): Vec2[] => {
      const zs = [from, -main / 2, -main + 0.001, -main - 0.001, to].filter(
        (z) => (z <= from && z >= to) || (z >= from && z <= to)
      )
      zs.sort((p, q) => (from > to ? q - p : p - q))
      return zs.map((z) => [Math.abs(z - from), y(z) - 0.04])
    }
    const valley = (e[1] - main) / 2
    const west: Vec2 = free ? f : [-0.01, valley]
    wall(k, s, west, a, { base: raised, tops: profile(west[1], 0), bands: paradeBrick })
    const side = last ? [opening(2.3, 0.9, 3.4, 4.5), opening(9.6, 1.6, 1, 2.2)] : []
    wall(
      k,
      s,
      b,
      c,
      { base: last ? undefined : raised, tops: profile(b[1], c[1]), bands: pale, ops: side },
      () => side.forEach(dress)
    )
    if (last) k.box(w - 0.077, 1.243, -1.391, 0.126, 2.856, 2.783, 'stock:#d8c29f')
    else wall(k, s, along(b, c, free ? 3.31 : 2.78), c, { tops: raised, bands: pale })
    if (free) wall(k, s, d, e, { tops: profile(d[1], e[1]), bands: pale })
    else {
      const line = profile(d[1], valley)
      line.push([e[1] - d[1], eaves - 0.04])
      wall(k, s, d, e, { base: raised, tops: line, bands: pale })
      wall(k, s, d, along(e, d, houseNumber === 8 ? 3.31 : 2.78), { tops: raised, bands: pale })
    }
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
    // The narrow return has its own shorter slope, meeting the adjacent
    // eaves instead of carrying a full-height ridge out to the street.
    const roof = (l: number, r: number, from: number, paint: Coat) => {
      const m = (from - main) / 2,
        peak = top + (from * fall) / 2,
        o = 0.172
      slope(
        k,
        s,
        [
          [l, eaves - o * fall, from + o],
          [r, eaves - o * fall, from + o],
          [r, peak, m],
          [l, peak, m],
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
          [r, peak, m],
          [l, peak, m],
        ],
        paint,
        eaves
      )
      ridge(k, [l, peak, m], [r, peak, m], '#575453', 0.079)
    }
    roof(-0.02, w + 0.02, 0, tile)
    if (!free) roof(e[0] - 0.02, -0.02, e[1], tile)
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
    if (!free) eavesBoard(k, e, f, eaves, { ...trim, out: 0.172, drop: 0.172 * fall })
    eavesBoard(k, a, b, eaves, { ...trim, out: 0.172, drop: 0.172 * fall })
    eavesBoard(k, [right, -main], [end, -main], eaves, { ...trim, out: 0.172, drop: 0.172 * fall })
    eavesBoard(k, c, d, foot, { ...trim, out: 0.25, drop: 0.25 * back })
  })
}
