import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { plate } from './bodleyMasonry'
import { coat } from './homeFinish'
import { both, crestOf, mews, range, ridges, roofs, type Hole, type P2, type V3 } from './honeyMews'
import { paintedSash, slope } from './laneStage'
import { stack } from './magdaleneVillage'

// No. 8 The Terrace, beside the corner shop: a two-storey bay of pale stone with panels of red
// terracotta, a hipped slate roof of its own with a red crest and a spike, and a round-headed
// front door in a stone ring.
// https://www.geograph.org.uk/photo/5905495 (24 August 2018), bay and shop from the north-east
// https://www.geograph.org.uk/photo/4434924 (18 April 2015), along the terrace
// Ridges and rear rooms follow the Environment Agency 1 m survey. The eaves continue those of
// the shop. Openings were read to about 0.15 m. The rear and the colour of the door are estimates.
export const brown = coat('gault:#8d8268').tint,
  slates = coat('slate:#6c7076').tint
const red = coat('brick:#b4705a').tint,
  terracotta = '#9c4a35',
  stone = 'portland:#d8c9a0',
  shade = 'portland:#b9ab85',
  white = '#eceae2',
  iron = '#25272a',
  lead = 'metal:#9aa0a5',
  glass = 'glass:#4b5963',
  eaves = 5.4,
  deep = 0.12

const square = (h: Hole): P2[] => [[h.x - h.w / 2, h.y], [h.x + h.w / 2, h.y], [h.x + h.w / 2, h.y + h.h], [h.x - h.w / 2, h.y + h.h]]
/** Side of an opening, seen from inside it. */
const jamb = (k: Kit, x: number, y0: number, y1: number, turn: 1 | -1, tint: string) =>
  k.at(x, 0, turn > 0 ? 0 : -deep, (turn * Math.PI) / 2, () => plate(k, [[0, y0], [deep, y0], [deep, y1], [0, y1]], [], 0, tint))
/** Red courses under the gutter, the lower one with teeth. */
function cornice(k: Kit, w: number) {
  k.box(w / 2, eaves - 0.3, 0.015, w, 0.24, 0.05, red)
  k.box(w / 2, eaves - 0.12, 0.045, w + 0.05, 0.09, 0.1, red)
  const n = Math.max(2, Math.round(w / 0.23))
  for (let i = 0; i < n; i++) k.box(((i + 0.5) * w) / n, eaves - 0.2, 0.05, 0.1, 0.07, 0.07, red)
  k.rod(-0.04, eaves - 0.01, 0.13, w + 0.04, eaves - 0.01, 0.13, 0.055, iron, 6)
}

const door = { x: 1.2, r: 0.5, floor: 0.16, spring: 2.2 }
function entrance(k: Kit) {
  const { x, r, floor, spring } = door,
    n = 14,
    z = -deep + 0.01
  const ring = (a: number, d: number, out: number): V3 => [x + d * Math.cos(a), spring + d * Math.sin(a), out]
  for (let i = 0; i < n; i++) {
    const [a, b] = [Math.PI * (1 - i / n), Math.PI * (1 - (i + 1) / n)],
      tint = i % 2 ? stone : 'portland:#d0c198'
    const quad = (p: V3, q: V3, m: V3, l: V3, t: string) => {
      k.tri(p, q, m, t)
      k.tri(p, m, l, t)
    }
    quad(ring(a, r, 0.035), ring(b, r, 0.035), ring(b, r + 0.24, 0.035), ring(a, r + 0.24, 0.035), tint)
    quad(ring(a, r + 0.24, 0.035), ring(b, r + 0.24, 0.035), ring(b, r + 0.24, 0), ring(a, r + 0.24, 0), tint)
    quad(ring(a, r, -deep), ring(b, r, -deep), ring(b, r, 0.035), ring(a, r, 0.035), shade)
    // Fanlight in a white frame
    k.tri([x, spring, z - 0.02], ring(b, r - 0.06, z - 0.02), ring(a, r - 0.06, z - 0.02), glass)
    quad(ring(a, r - 0.07, z), ring(b, r - 0.07, z), ring(b, r, z), ring(a, r, z), white)
  }
  for (const t of both) {
    k.box(x + t * (r + 0.12), spring - 0.06, 0.03, 0.28, 0.13, 0.12, stone)
    k.box(x + t * (r - 0.04), (floor + spring) / 2, z, 0.08, spring - floor, 0.1, white)
  }
  k.box(x, spring, z, 2 * r, 0.08, 0.1, white)
  const w = 2 * r - 0.16,
    h = spring - 0.04 - floor
  k.box(x, floor + h / 2, z - 0.03, w, h, 0.05, '#2b3440')
  for (const t of both)
    for (const [v, high] of [[0.45, 0.62], [1.4, 0.92]]) {
      k.box(x + t * w * 0.24, floor + v, z - 0.002, w * 0.34, high, 0.01, '#222a34')
      k.box(x + t * w * 0.24, floor + v - high / 2, z + 0.004, w * 0.34, 0.02, 0.012, '#3a4552')
    }
  k.box(x, floor + 0.95, z, 0.24, 0.05, 0.02, '#b8a468')
  k.box(x + w * 0.4, floor + 1.02, z + 0.02, 0.05, 0.05, 0.05, '#b8a468')
  k.box(x, floor - 0.12, 0.13, 1.2, 0.22, 0.52, 'portland:#a39c8c')
}

/** One side of the stone bay, with a sash on both floors and a terracotta panel between them. */
function baySide(k: Kit, w: number, foot: number, net: [number, number]) {
  const wide = w - (w > 1.1 ? 0.4 : 0.36),
    x = w / 2,
    low: Hole = { x, y: 0.78, w: wide, h: 1.82 },
    high: Hole = { x, y: 3.56, w: wide, h: 1.42 }
  plate(k, [[0, foot], [w, foot], [w, eaves], [0, eaves]], [low, high].map(square), 0, stone)
  for (const [i, h] of [low, high].entries()) {
    for (const t of both) jamb(k, h.x + (t * h.w) / 2, h.y, h.y + h.h, t > 0 ? -1 : 1, shade)
    paintedSash(k, { ...h, h: h.h - 0.07 }, white, { cols: 1, sill: false, net: net[i], edge: 0.055, z: -0.03 })
    // Head with a small curve at both corners, and a sill
    k.box(x, h.y + h.h - 0.03, -0.05, h.w, 0.07, 0.12, shade)
    for (const t of both) k.box(x + t * (h.w / 2 - 0.05), h.y + h.h - 0.09, -0.02, 0.1, 0.07, 0.06, stone)
    k.box(x, h.y - 0.05, 0.04, w + 0.06, 0.1, 0.13, stone)
  }
  // Brick below the window and between the floors, in moulded frames of stone
  k.box(x, (foot + 0.6) / 2, 0.012, w, 0.6 - foot, 0.03, brown)
  k.box(x, 2.78, 0.05, w + 0.06, 0.1, 0.14, shade)
  k.box(x, 2.86, 0.03, w + 0.03, 0.06, 0.1, stone)
  k.box(x, 3.17, 0.012, w, 0.56, 0.03, brown)
  k.box(x, 3.17, 0.03, wide + 0.04, 0.5, 0.03, terracotta)
  k.box(x, 3.17, 0.046, wide - 0.06, 0.4, 0.012, '#8a3f2d')
  // Raised leaf work, only as light and dark lines
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 2; j++) {
      const [u, v] = [x + (i - 1) * (wide - 0.2) * 0.34, 3.08 + j * 0.18]
      k.box(u, v, 0.055, 0.13, 0.03, 0.012, '#b05a42', 0, 0, i % 2 ? 0.7 : -0.7)
      k.box(u, v, 0.055, 0.13, 0.03, 0.012, '#a5523c', 0, 0, i % 2 ? -0.7 : 0.7)
    }
  cornice(k, w)
}

export function endHouse(k: Kit, site: Feature) {
  mews(k, site, 1, 10.1, (s) => {
    const p = site.points.map(s.local),
      { foot } = s,
      depth = -8.4,
      [w] = p[6]
    const main = range([[0, 0], [w, 0], [p[7][0], depth], [-0.3, depth]], [[eaves, 0.83], 'open', [eaves, 0.83], 'open'], 0.16),
      bay = range([p[2], p[3], p[4], p[5], [p[5][0], -3.4], [p[2][0], -3.4]], [[eaves + 0.16, 1.85], [eaves + 0.16, 1.9], [eaves + 0.16, 1.74], [eaves + 0.16, 1.67], 'open', [eaves + 0.16, 1.67]], 0.14),
      wing = range([[-0.3, -7], [3.9, -7], p[9], [-0.43, p[9][1]]], ['open', [5.5, 0.6], 'gable', 'open'], 0.2, 0.1),
      all = [main, bay, wing]

    // Front: door and a narrow sash in brown brick, then the bay
    const over: Hole = { x: door.x - 0.05, y: 3.6, w: 0.7, h: 1.4 },
      w0 = p[2][0]
    const arch: P2[] = [
      [door.x - door.r, door.floor],
      [door.x + door.r, door.floor],
      ...Array.from({ length: 15 }, (_, i): P2 => [door.x + door.r * Math.cos((Math.PI * i) / 14), door.spring + door.r * Math.sin((Math.PI * i) / 14)]),
    ]
    plate(k, [[0, foot], [w0, foot], [w0, eaves], [0, eaves]], [arch, square(over)], 0, brown)
    for (const t of both) {
      jamb(k, door.x + t * door.r, door.floor, door.spring, t > 0 ? -1 : 1, brown)
      jamb(k, over.x + (t * over.w) / 2, over.y, over.y + over.h, t > 0 ? -1 : 1, brown)
    }
    paintedSash(k, over, white, { cols: 1, sill: false, edge: 0.055 })
    k.box(over.x, over.y - 0.05, 0.03, over.w + 0.2, 0.1, 0.2, stone)
    entrance(k)
    cornice(k, w0 - 0.05)
    for (const [i, net] of [[2, [0.95, 0]], [3, [0.5, 0]], [4, [0.95, 0.95]]] as [number, [number, number]][]) {
      const [a, b] = [p[i], p[i + 1]]
      k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => baySide(k, Math.hypot(b[0] - a[0], b[1] - a[1]), foot, net))
    }
    s.wall({ a: p[5], b: p[6], top: eaves, tint: brown }, (l) => {
      cornice(k, l)
      k.rod(l - 0.16, eaves - 0.05, 0.1, l - 0.16, foot, 0.08, 0.05, iron, 7)
    })
    // Party walls where they stand above the neighbours
    s.wall({ a: p[6], b: [p[7][0], depth], from: 2, top: crestOf(all, p[6], [p[7][0], depth], eaves), tint: brown })
    s.wall({ a: [-0.3, depth], b: [0, 0], from: 3, top: crestOf([main], [-0.3, depth], [0, 0], eaves), tint: brown })

    // Rear wing on the party wall, a low store beside it and a low room behind
    const rear = p[9][1],
      left: P2 = [-0.43, rear],
      low = 2.35,
      flat = 3.1
    const back: Hole[] = [{ x: 0.95, y: 3.5, w: 0.75, h: 1.3 }]
    s.wall({ a: [p[7][0], depth], b: [3.9, depth], top: eaves, tint: brown, holes: back }, () => back.forEach((h) => paintedSash(k, h, white, { cols: 1 })))
    const flank: Hole[] = [{ x: 1.8, y: 3.4, w: 0.8, h: 1.35 }]
    s.wall({ a: [3.9, depth], b: p[9], top: crestOf([wing], [3.9, depth], p[9], 5.5), tint: brown, holes: flank }, () => flank.forEach((h) => paintedSash(k, h, white, { cols: 1 })))
    const end: Hole[] = [{ x: 2, y: 3.6, w: 0.95, h: 1.4 }]
    s.wall({ a: p[9], b: left, top: crestOf([wing], p[9], left, 5.5), tint: brown, holes: end }, () => end.forEach((h) => paintedSash(k, h, white, { cols: 1 })))
    s.wall({ a: left, b: [-0.3, depth], from: 2, top: crestOf([wing], left, [-0.3, depth], 7.9), tint: brown })
    s.wall({ a: p[7], b: p[8], top: low, tint: brown })
    s.wall({ a: p[8], b: p[9], top: low, tint: brown }, (l) => {
      const g = s.ground(4.6, rear - 0.3)
      k.box(l / 2, g + 1, 0.02, 0.85, 2, 0.05, '#4a5a50')
    })
    const glazed: Hole = { x: 2.1, y: 0.12, w: 2.6, h: 2.2 }
    s.wall({ a: p[9], b: p[10], top: flat, tint: brown })
    s.wall({ a: p[10], b: p[0], top: flat, tint: brown, holes: [glazed] }, () => {
      paintedSash(k, { ...glazed, x: glazed.x - 0.65, w: 1.3 }, white, { cols: 1, rows: 1, sill: false })
      paintedSash(k, { ...glazed, x: glazed.x + 0.65, w: 1.3 }, white, { cols: 1, rows: 1, sill: false })
    })
    s.wall({ a: p[0], b: left, top: flat, tint: brown })
    const felt = 'asphalt:#6a6c6d',
      lid = (ring: P2[], y: number) => slope(k, ring.map(([x, z]): V3 => [x, y, z]), felt)
    lid([p[0], p[10], p[9], left], flat - 0.02)
    lid([p[9], p[8], p[7], [3.9, depth]], low - 0.02)
    for (const [a, b, y] of [[p[9], p[10], flat], [p[10], p[0], flat], [p[0], left, flat], [p[7], p[8], low], [p[8], p[9], low]] as [P2, P2, number][])
      k.at((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => k.box(0, 0.02, 0, Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.04, 0.09, 0.14, '#d3d0c6'))

    roofs(k, all, slates, iron)
    const c = (p[3][0] + p[4][0]) / 2 - 0.06,
      ridge = depth / 2,
      peak: P2 = [c, -0.42]
    ridges(k, all, [[[0.02, ridge], [w - 0.2, ridge]]], 'slate:#8b7f78')
    ridges(k, all, [[peak, [c, -2.55]]], '#a5523c')
    // Lead on the hips and valleys, red crest and a spike at both ends
    const at = ([x, z]: P2): V3 => [x, Math.min(...bay.planes.map((q) => q[0] * x + q[1] * z + q[2])) + 0.01, z]
    for (const i of [1, 2]) {
      const [a, b] = [at([bay.ring[i][0], bay.ring[i][1] - 0.01]), at(peak)]
      k.rod(...a, ...b, 0.045, lead, 5)
    }
    const top = at(peak)[1]
    for (let z = -0.55; z > -2.5; z -= 0.24) k.box(c, top + 0.12, z, 0.035, 0.12, 0.1, '#a5523c')
    for (const z of [peak[1], -2.5]) {
      k.rod(c, top, z, c, top + 0.75, z, 0.022, '#a5523c', 5)
      k.ball(c, top + 0.3, z, 0.07, 0.07, 0.07, '#a5523c')
      k.ball(c, top + 0.5, z, 0.05, 0.05, 0.05, '#a5523c')
    }
    stack(k, 0.42, ridge, 0.75, 1.15, 7.8, 10.2, brown, { pots: 4, pot: '#a8452f', cap: red })
  })
}
