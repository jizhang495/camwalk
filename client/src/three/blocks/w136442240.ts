import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import {
  along,
  both,
  chimney,
  door,
  front,
  gabled,
  flat,
  paned,
  plain,
  reveal,
  soffit,
  tiled,
  type Front,
  type Hole,
  type P2,
  type Section,
  type V3,
  type Window,
} from '../regional/castleEndTimber'
import {
  barnack,
  box,
  buff,
  facet,
  gardenDoor,
  leadHip,
  lumps,
  masonry,
  patina,
  pierced,
  quoins,
  restored,
  slabs,
  weathered,
} from '../regional/oldHallMasonry'
import type { BuildingDetail } from './types'

// Merton Hall, three houses in one line. The stone solar wing of about 1200
// joins the School of Pythagoras. A close-studded range of the 16th century
// follows, then a lower-status extension of the later 17th century that ends in
// a shaped brick gable.
// https://britishlistedbuildings.co.uk/101331893-merton-hall-cambridge-castle-ward
// https://www.british-history.ac.uk/rchme/cambs/pp358-391 (monument 292)
// https://www.british-history.ac.uk/rchme/cambs/plate-306 (garden front, before 1959)
// https://www.geograph.org.uk/photo/742924 (29 March 2008, garden front)
// https://www.geograph.org.uk/photo/742893 (29 March 2008, from the south)
// https://www.geograph.org.uk/photo/6524169 (1 July 2020, shaped gable from the drive)
// https://www.geograph.org.uk/photo/7796803 (27 April 2024, the same with ivy on the right)
//
// Positions on the garden front come from a camera fitted to the 2008 view and
// from the older plate, to about 0.4 m. The yard front is an estimate apart
// from its white leaning wall, gabled south bay, three dormers and door hood.
// The frame runs along the garden front from the shaped gable to the solar.
const W = 28.96,
  joint = 9.76, // 16th and 17th-century work meet
  solar = 23.4,
  rear = (x: number) => -6.44 + (0.71 * x) / W,
  crown = (x: number) => rear(x) / 2

const white = '#f2f0ea',
  plaster = '#e9e6dc',
  oak = 'matte:#2b2723',
  tile = 'slate:#c4a78f',
  ridgeTile = 'slate:#b39680',
  limed = 'paintedStock:#eceae2',
  mauve = 'stock:#f1e0cb',
  sooty = 'stock:#ada19c',
  red = 'stock:#dcb9a2',
  gault = 'stock:#dcd5c2',
  cream = 'matte:#d8cfb8',
  lead = 'metal:#a9b0b6',
  black = 'enamel:#1d1e1f',
  pot = 'matte:#8f5541'

type Range = { x0: number; x1: number; eave: number; back: number; ridge: number }
const lip = 0.28
const extension: Range = { x0: 0.34, x1: joint, eave: 4.6, back: 4.8, ridge: 8.3 },
  timber: Range = { x0: joint, x1: solar, eave: 4.5, back: 4.4, ridge: 7.9 },
  stone: Range = { x0: solar, x1: W, eave: 5.8, back: 5.8, ridge: 8.9 }
/** Front to rear profile of a range at x. Heights are those of the tiles over each wall face. */
function section(r: Range, x: number): Section {
  const m = crown(x),
    b = rear(x)
  const f = (r.ridge - r.eave) / -m,
    g = (r.ridge - r.back) / (m - b)
  return [
    [lip, r.eave - lip * f],
    [m, r.ridge],
    [b - lip, r.back - lip * g],
  ]
}

function slopes(k: Kit, r: Range) {
  const a = section(r, r.x0),
    b = section(r, r.x1)
  const v = (s: Section, i: number, x: number): V3 => [x, s[i][1], s[i][0]]
  const dip = (x: number, z: number) => {
    const t = (x - r.x0) / (r.x1 - r.x0)
    const s = section(r, x)
    const y = z > s[1][0] ? s[1][1] - ((z - s[1][0]) * (s[1][1] - s[0][1])) / (s[0][0] - s[1][0]) : s[1][1]
    const rise = Math.max(0, Math.min(1, (y - r.eave) / (r.ridge - r.eave)))
    return 0.06 * rise * (Math.sin(Math.PI * t) + 0.22 * Math.sin(2.1 * x) * Math.sin(Math.PI * t))
  }
  tiled(k, [v(a, 0, r.x0), v(b, 0, r.x1), v(b, 1, r.x1), v(a, 1, r.x0)], tile, { open: [0], dip })
  tiled(k, [v(b, 2, r.x1), v(a, 2, r.x0), v(a, 1, r.x0), v(b, 1, r.x1)], tile, { open: [0], dip })
  // Weathered and replaced tiles on both slopes, in the plane of each.
  const mid = (r.x0 + r.x1) / 2,
    p = section(r, mid)
  for (const i of [0, 2]) {
    const fall = Math.hypot(p[i][0] - p[1][0], p[1][1] - p[i][1]),
      f: V3 = [0, (p[i][1] - p[1][1]) / fall, (p[i][0] - p[1][0]) / fall]
    const lean = (crown(r.x1) - crown(r.x0)) / (r.x1 - r.x0),
      e = Math.hypot(1, lean)
    const level = (x: number, z: number) => {
      const s = section(r, x)
      return s[1][1] - ((z - s[1][0]) * (s[1][1] - s[i][1])) / (s[i][0] - s[1][0])
    }
    const o: V3 = [r.x0, r.ridge, crown(r.x0)]
    // The slope widens a little along the house, so follow its true height.
    patina(k, o, [1 / e, 0, lean / e], f, r.x1 - r.x0, fall, Math.round((r.x1 - r.x0) * (i ? 12 : 20)), {
      on: (x) => x > r.x0 && x < r.x1,
      dip: (x, z) => dip(x, z) + (r.ridge + ((z - crown(x)) * f[1]) / f[2]) - level(x, z),
      seed: Math.round(r.x0) + i,
    })
  }
  const n = Math.round((r.x1 - r.x0) / 1.6)
  for (let i = 0; i < n; i++) {
    const at = (j: number): V3 => {
      const x = r.x0 + ((r.x1 - r.x0) * j) / n
      return [x, r.ridge - dip(x, crown(x)) + 0.01, crown(x)]
    }
    k.rod(...at(i), ...at(i + 1), 0.09, ridgeTile, 7)
  }
  // Boarding under the tiles on both sides.
  for (const [i, wall] of [
    [0, () => 0],
    [2, rear],
  ] as const)
    facet(
      k,
      [
        [r.x0, a[i][1] - 0.05, a[i][0]],
        [r.x1, b[i][1] - 0.05, b[i][0]],
        [r.x1, (i ? r.back : r.eave) - 0.03, wall(r.x1)],
        [r.x0, (i ? r.back : r.eave) - 0.03, wall(r.x0)],
      ],
      [0, -1, 0],
      'matte:#2c2420'
    )
}
// Wall across the range where a higher roof ends over a lower one.
// The garden half and the yard half have different coats.
function crossGable(k: Kit, r: Range, x: number, foot: number, toward: number, garden: string, yard = garden) {
  const s = section(r, x)
  for (const [i, inset, tint] of [
    [0, -0.06, garden],
    [2, 0.06, yard],
  ] as const)
    facet(
      k,
      [
        [x, foot, s[i][0] + inset],
        [x, s[i][1] - 0.02, s[i][0] + inset],
        [x, r.ridge - 0.02, s[1][0]],
        [x, foot, s[1][0]],
      ],
      [toward, 0, 0],
      tint
    )
  // Edge of the last tiles over the verge.
  for (const i of [0, 2]) {
    const p: V3 = [x, s[i][1] - 0.02, s[i][0]],
      q: V3 = [x, r.ridge - 0.02, s[1][0]]
    k.rod(...p, ...q, 0.04, 'matte:#5d4c42', 4)
  }
}

// The solar roof runs on into the yard slope of the great hall and meets it in
// two lead valleys. Hall levels are 0.16 lower on this datum.
function solarRoof(k: Kit) {
  slopes(k, { ...stone, x1: W - 0.05 })
  crossGable(k, stone, solar, 4.4, -1, 'plaster:#a5957c', plaster)
  const s = section(stone, W)
  const hall = 0.881 // slope of the hall roof
  const depth = (y: number) => (y - 7.04) / hall
  const ridge: V3 = [W + depth(stone.ridge), stone.ridge, s[1][0]]
  for (const i of [0, 2]) {
    const eave = s[i],
      z = (y: number) => eave[0] + ((s[1][0] - eave[0]) * (y - eave[1])) / (stone.ridge - eave[1])
    const foot: V3 = [W, 7.04, z(7.04)]
    const a: V3 = [W - 0.05, stone.ridge, s[1][0]],
      b: V3 = [W - 0.05, eave[1], eave[0]],
      c: V3 = [W, eave[1], eave[0]]
    tiled(k, [b, c, foot, ridge, a], tile)
    leadHip(k, foot, ridge, [a, [foot[0], foot[1], foot[2] + (i ? -1 : 1)]], 0.19)
  }
  k.rod(W - 0.05, stone.ridge + 0.01, s[1][0], ridge[0], ridge[1] + 0.01, ridge[2], 0.09, ridgeTile, 7)
  // Broad thin stack against the hall, three pots across.
  k.at(W - 0.72, 0, -1.72, Math.PI / 2, () => {
    chimney(k, { x: 0, z: 0, w: 2, d: 0.52, foot: 6, top: 9.95, tint: gault, pots: [3, 1], pot, tall: 0.72 })
    k.box(0, 9.55, 0, 2.06, 0.08, 0.58, gault)
  })
  k.box(W - 0.72, 6.83, -0.68, 0.66, 0.16, 0.14, 'metal:#c4cad0', 0.7)
}

/** Studs at a regular pitch, a wide post every fourth, with gaps for windows. */
function studs(
  k: Kit,
  x0: number,
  x1: number,
  low: number,
  high: number,
  z: number,
  pitch = 0.37,
  gaps: P2[] = [],
  seed = 0
) {
  const n = Math.max(1, Math.round((x1 - x0) / pitch))
  for (let i = 0; i <= n; i++) {
    const w = (i + seed) % 4 === 0 ? 0.24 : 0.13 + 0.03 * ((i * 7 + seed) % 3)
    const x = Math.min(
      x1 - w / 2,
      Math.max(x0 + w / 2, x0 + ((x1 - x0) * i) / n + 0.04 * Math.sin(i * 5 + seed))
    )
    if (gaps.some(([l, r]) => x + w / 2 > l && x - w / 2 < r)) continue
    k.box(x, (low + high) / 2, z + 0.008, w, high - low, 0.05, oak, 0, 0, 0.004 * Math.sin(i * 3 + seed))
  }
}
const beam = (k: Kit, x0: number, x1: number, y: number, h: number, z: number, d = 0.08) =>
  k.box((x0 + x1) / 2, y, z + 0.02, x1 - x0, h, d, oak)
function stroke(
  k: Kit,
  x: number,
  y: number,
  u: number,
  v: number,
  z: number,
  w: number,
  tint = oak,
  d = 0.06
) {
  k.box((x + u) / 2, (y + v) / 2, z, Math.hypot(u - x, v - y), w, d, tint, 0, 0, Math.atan2(v - y, u - x))
}
/** A slightly cambered tie or collar in three pieces. */
function cambered(k: Kit, x0: number, x1: number, y: number, h: number, z: number, rise: number) {
  const a = x0 + (x1 - x0) * 0.33,
    b = x0 + (x1 - x0) * 0.67
  stroke(k, x0, y, a + 0.02, y + rise, z, h)
  stroke(k, a - 0.02, y + rise, b + 0.02, y + rise, z, h)
  stroke(k, b - 0.02, y + rise, x1, y, z, h)
}

const casement: Window = { cols: 4, rows: 8, lights: 2, frame: white, bar: white, f: 0.06, drape: 'sides' }

/** Three-sided window bay on the ground floor under a flat lead top. */
function bay(
  k: Kit,
  base: number,
  ground: number,
  [a, b, c, d]: [number, number, number, number],
  o: { back?: number; out?: number; sill: number; head: number; door?: number; wall?: string }
) {
  const { back = 0, out = 0.84, sill, head, wall = limed } = o
  const plan: P2[] = [
    [a, back],
    [b, out],
    [c, out],
    [d, back],
  ]
  for (let i = 0; i < 3; i++)
    along(k, plan[i], plan[i + 1], (w) => {
      const x = w / 2
      k.box(x, head + 0.09, -0.02, w + 0.02, 0.2, 0.1, white)
      if (o.door === i) {
        gardenDoor(k, x, ground + 0.03, w - 0.22, head, 0, true)
      } else {
        plain(k, 0, w, base, sill, 0, wall)
        k.box(x, sill - 0.04, 0.03, w + 0.06, 0.08, 0.16, white)
        paned(k, x, sill, w - 0.14, head - sill + 0.02, {
          cols: 4,
          rows: 4,
          sash: true,
          frame: white,
          bar: white,
          f: 0.07,
        })
      }
      k.box(0.03, (sill + head) / 2, -0.01, 0.11, head - sill + 0.1, 0.11, white)
      k.box(w - 0.03, (sill + head) / 2, -0.01, 0.11, head - sill + 0.1, 0.11, white)
    })
  // Weathered lead, a little green, laid to a slight fall.
  const top = head + 0.2
  facet(
    k,
    [
      [a - 0.08, top + 0.1, back],
      [b - 0.06, top, out + 0.08],
      [c + 0.06, top, out + 0.08],
      [d + 0.08, top + 0.1, back],
    ],
    [0, 1, 0],
    'metal:#8fa39a'
  )
  for (let i = 0; i < 3; i++)
    along(k, plan[i], plan[i + 1], (w) => k.box(w / 2, top - 0.03, 0.045, w + 0.1, 0.07, 0.09, 'metal:#7f958c'))
}

const pipe = (k: Kit, x: number, top: number, foot: number, z = 0.1) => {
  k.rod(x, top, z, x, foot, z, 0.052, cream, 8)
  k.box(x, top + 0.12, z + 0.02, 0.27, 0.22, 0.2, cream)
  k.box(x, top + 0.25, z + 0.02, 0.33, 0.06, 0.25, cream)
  k.box(x, top - 0.04, z + 0.01, 0.17, 0.12, 0.14, cream)
  for (const t of [0.3, 0.66]) k.box(x, foot + (top - foot) * t, z - 0.02, 0.18, 0.06, 0.12, cream)
  k.rod(x, foot + 0.03, z, x, foot - 0.02, z + 0.14, 0.055, cream, 7)
}

const mainWindows: Hole[] = [
  { x: 11.86, y: 2.5, w: 1.18, h: 1.78 },
  { x: 15.42, y: 2.5, w: 1.2, h: 1.78 },
]
// Close studding with a girding beam, tall casements and one large bay.
function studdedRange(f: Front) {
  const { k, base, grade } = f
  const x0 = joint,
    x1 = 17.32,
    g = (x: number) => grade(x, 0.3)
  plain(k, x0, solar, base, 2.05, 0, plaster)
  plain(k, x0, solar, 2.05, timber.eave, 0, plaster, mainWindows)
  k.box((x0 + solar) / 2, g(16) + 0.02, 0.03, solar - x0, 0.26, 0.09, 'plaster:#b5b1a8')
  beam(k, x0, x1, 2.14, 0.22, 0)
  beam(k, x0, x1, 4.34, 0.14, 0)
  const gaps = mainWindows.map((o): P2 => [o.x - o.w / 2 - 0.02, o.x + o.w / 2 + 0.02])
  studs(k, x0, x1, 2.24, 4.3, 0, 0.37, gaps, 1)
  for (const o of mainWindows) {
    reveal(k, o, 0, 0.06, white)
    paned(k, o.x, o.y, o.w, o.h, { ...casement, z: 0.02 })
    studs(k, o.x - 0.42, o.x + 0.42, 2.24, 2.44, 0, 0.36, [], 1)
    for (const s of both) k.box(o.x + s * (o.w / 2 + 0.1), 3.3, 0.008, 0.18, 2.12, 0.05, oak)
  }
  const doorway: P2 = [11.2, 12.3]
  studs(k, x0, 13.65, g(12) + 0.12, 2.04, 0, 0.39, [doorway], 2)
  studs(k, 16.86, x1, g(17) + 0.12, 2.04, 0, 0.36, [], 3)
  gardenDoor(k, 11.75, g(11.75) + 0.02, 0.86, 1.97, 0.02)
  bay(k, base, g(15.2), [13.72, 14.7, 15.8, 16.8], { sill: 0.22, head: 1.84, wall: plaster })
  pipe(k, 13.42, 2.34, g(13.4))
  pipe(k, 17.16, 3.72, g(17.2))
  k.rod(17.16, 4.3, 0.24, 17.16, 3.95, 0.12, 0.05, cream, 7)
  // Shallow cream gutter along the eaves.
  k.rod(0.4, 4.24, 0.33, 17.2, 4.18, 0.33, 0.055, 'matte:#b9b29d', 7)
}

/** The white extension, with a bay, a casement and a dormer to each room. */
function extensionFront(f: Front) {
  const { k, base, grade } = f
  const windows: Hole[] = [
    { x: 2.95, y: 2.6, w: 0.92, h: 1.62 },
    { x: 8.42, y: 2.72, w: 1.0, h: 1.4 },
  ]
  plain(k, 0, joint, base, 2.05, 0, plaster)
  plain(k, 0, joint, 2.05, extension.eave, 0, plaster, windows)
  k.box(joint / 2, grade(5, 0.3) + 0.02, 0.03, joint, 0.24, 0.09, 'plaster:#b5b1a8')
  windows.forEach((o, i) => {
    reveal(k, o, 0, 0.06, white)
    paned(k, o.x, o.y, o.w, o.h, { ...casement, cols: 3, rows: i ? 6 : 8, z: 0.015 })
  })
  paned(k, 9.18, 2.72, 0.42, 1.4, { cols: 2, rows: 6, frame: white, bar: white, f: 0.05, z: 0.01 })
  bay(k, base, grade(2.6, 0.5), [1.2, 2.1, 3.1, 4.0], { sill: 0.3, head: 1.86, door: 1 })
  bay(k, base, grade(8.4, 0.5), [6.95, 7.9, 8.9, 9.7], { sill: 0.42, head: 1.86 })
  // Old joints and rainwater pipes in the plaster.
  k.box(9.76, 3.3, 0.012, 0.1, 2.6, 0.05, '#77706a')
  pipe(k, 4.7, 3.9, grade(4.7, 0.3))
  pipe(k, 6.55, 3.9, grade(6.5, 0.3))
}

// Two jettied gables under the end of the timber range. The higher one keeps
// its joists and brackets. The plain one is of the 20th century.
type Gable = { x: number; half: number; z: number; foot: number; eave: number; peak: number }
const old: Gable = { x: 21.7, half: 1.66, z: 0.5, foot: 2.3, eave: 4.3, peak: 6.86 },
  plainGable: Gable = { x: 18.62, half: 1.26, z: 0.86, foot: 2.2, eave: 4.5, peak: 6.2 }

function gableRoof(k: Kit, g: Gable) {
  const s = section(timber, g.x),
    slope = (g.peak - g.eave) / g.half,
    out = 0.17
  const main = (y: number) => s[0][0] + ((s[1][0] - s[0][0]) * (y - s[0][1])) / (s[1][1] - s[0][1])
  const low = g.eave - out * slope,
    z = g.z + 0.2
  for (const side of both) {
    const x = g.x + side * (g.half + out)
    tiled(
      k,
      [
        [x, low + 0.05, z],
        [g.x, g.peak + 0.05, z],
        [g.x, g.peak + 0.05, main(g.peak) - 0.12],
        [x, low + 0.05, Math.min(z - 0.2, main(low) - 0.12)],
      ],
      tile,
      { open: [0, 3] }
    )
    // Barge board under the verge, then the boarding behind it.
    stroke(k, g.x + side * (g.half + out - 0.02), low - 0.02, g.x, g.peak - 0.06, z - 0.05, 0.16, oak, 0.05)
    facet(
      k,
      [
        [x, low, z - 0.02],
        [g.x, g.peak, z - 0.02],
        [g.x, g.peak, g.z],
        [x, low, g.z],
      ],
      [0, -1, 0],
      'matte:#2c2420'
    )
  }
  k.rod(g.x, g.peak + 0.06, z, g.x, g.peak + 0.06, main(g.peak), 0.075, ridgeTile, 6)
}
function gableFront(k: Kit, g: Gable, holes: Hole[]) {
  const l = g.x - g.half,
    r = g.x + g.half
  pierced(
    k,
    [
      [l, g.foot],
      [r, g.foot],
      [r, g.eave],
      [g.x, g.peak],
      [l, g.eave],
    ],
    g.z,
    plaster,
    holes.map(({ x, y, w, h }): P2[] => [
      [x - w / 2, y],
      [x + w / 2, y],
      [x + w / 2, y + h],
      [x - w / 2, y + h],
    ])
  )
  for (const s of both)
    along(k, s < 0 ? [l, 0] : [r, g.z], s < 0 ? [l, g.z] : [r, 0], (w) => {
      plain(k, 0, w, g.foot, g.eave - 0.05, 0, plaster)
      for (const x of [0.07, w / 2, w - 0.07])
        k.box(x, (g.foot + g.eave) / 2, 0.005, 0.12, g.eave - g.foot, 0.04, oak)
      k.box(w / 2, g.foot + 0.1, 0.012, w, 0.2, 0.05, oak)
    })
  soffit(
    k,
    [
      [l, g.z],
      [r, g.z],
      [r, 0],
      [l, 0],
    ],
    g.foot + 0.02,
    '#b9b2a2'
  )
}
function oldGable(f: Front) {
  const { k, base, grade } = f,
    g = old,
    z = g.z
  const window: Hole = { x: 21.55, y: 2.72, w: 1.22, h: 1.7 }
  gableFront(k, g, [window])
  reveal(k, window, z, 0.05, white)
  paned(k, window.x, window.y, window.w, window.h, { ...casement, cols: 3, z: z + 0.02 })
  const l = g.x - g.half,
    r = g.x + g.half
  for (const x of [l + 0.1, r - 0.1]) k.box(x, (g.foot + g.eave) / 2, z + 0.01, 0.2, g.eave - g.foot, 0.06, oak)
  k.box((l + r) / 2, 2.42, z + 0.03, r - l + 0.04, 0.22, 0.11, oak)
  cambered(k, l, r, 4.5, 0.18, z + 0.012, 0.1)
  cambered(k, g.x - 0.76, g.x + 0.76, 5.66, 0.15, z + 0.012, 0.07)
  // Studs below the tie, between tie and collar, and in the apex.
  studs(k, l + 0.2, r - 0.2, 2.52, 4.46, z, 0.36, [[window.x - 0.68, window.x + 0.68]], 1)
  studs(k, window.x - 0.5, window.x + 0.5, 2.52, 2.68, z, 0.33, [], 1)
  for (const s of both) k.box(window.x + s * 0.68, 3.55, z + 0.01, 0.13, 1.9, 0.05, oak)
  for (let i = -3; i <= 3; i++) {
    const x = g.x + i * 0.36,
      top = Math.min(5.68, g.peak - (Math.abs(i) * 0.36 * (g.peak - g.eave)) / g.half - 0.14)
    if (top > 4.75) k.box(x, (4.62 + top) / 2, z + 0.008, i % 2 ? 0.17 : 0.12, top - 4.62, 0.05, oak)
  }
  for (const x of [-0.2, 0.2]) k.box(g.x + x, 5.98, z + 0.008, 0.1, 0.6, 0.05, oak)
  // Curved braces from the wall posts to the tie.
  for (const s of both) {
    const x = s < 0 ? l + 0.12 : r - 0.12,
      u = s < 0 ? window.x - 0.7 : window.x + 0.72
    stroke(k, x, 4.18, (x + u) / 2, 3.72, z + 0.03, 0.17)
    stroke(k, (x + u) / 2, 3.76, u, 3.3, z + 0.03, 0.17)
  }
  // Ends of the floor joists below the bressumer, and a bracket at each end.
  for (let i = 0; i < 7; i++) k.box(l + 0.2 + (i * (r - l - 0.4)) / 6, 2.22, z - 0.14, 0.17, 0.17, 0.42, oak)
  for (const x of [l + 0.08, r - 0.08]) {
    k.box(x, (base + 2.3) / 2, 0.02, 0.17, 2.3 - base, 0.12, oak)
    k.box(x, 2.0, 0.17, 0.13, 0.36, 0.2, oak, -0.55)
    k.box(x, 2.14, 0.32, 0.13, 0.17, 0.2, oak, -0.3)
  }
  bay(k, base, grade(21.3, 0.5), [19.98, 20.75, 21.75, 22.5], {
    sill: 0.36,
    head: 1.76,
    door: 1,
  })
  k.rod(r + 0.02, 4.0, z + 0.16, r + 0.02, 3.7, 0.12, 0.045, cream, 7)
  k.rod(r + 0.02, 3.72, 0.12, r + 0.02, grade(23.3) + 0.02, 0.12, 0.045, cream, 7)
  gableRoof(k, g)
}
function newGable(f: Front) {
  const { k, grade } = f,
    g = plainGable,
    z = g.z
  const l = g.x - g.half,
    r = g.x + g.half
  const lights: Hole[] = [
    { x: l + 0.68, y: 3.24, w: 1.06, h: 1.02 },
    { x: r - 0.68, y: 3.24, w: 1.06, h: 1.02 },
  ]
  gableFront(k, g, lights)
  for (const o of lights) {
    reveal(k, o, z, 0.05, white)
    paned(k, o.x, o.y, o.w, o.h, {
      cols: 2,
      rows: 3,
      lights: 2,
      frame: white,
      bar: white,
      f: 0.05,
      z: z + 0.02,
      drape: 'sides',
    })
  }
  for (const [y, h] of [
    [2.3, 0.2],
    [3.14, 0.16],
    [4.38, 0.2],
  ])
    k.box(g.x, y, z + 0.015, r - l + 0.02, h, 0.07, oak)
  for (const x of [l + 0.08, g.x, r - 0.08]) k.box(x, 3.3, z + 0.012, 0.16, 1.98, 0.06, oak)
  for (const x of [l + 0.68, r - 0.68]) k.box(x, 2.72, z + 0.008, 0.12, 0.7, 0.05, oak)
  k.box(g.x, 4.53, z + 0.05, r - l + 0.12, 0.06, 0.12, 'metal:#8f9698')
  // Recessed ground floor behind black brackets.
  studs(k, 17.44, 19.86, grade(18.6, 0.3) + 0.12, 2.18, 0, 0.31, [], 1)
  k.box(19.78, 1.04, 0.012, 0.3, 2.2, 0.06, oak)
  for (const x of [l + 0.14, r - 0.05]) {
    stroke(k, x, 1.3, x + 0.001, 2.2, 0.05, 0.12)
    k.box(x, 1.72, 0.42, 0.11, 1.12, 0.12, oak, 0.75)
  }
  k.box(l + 0.14, 1.24, 0.1, 0.1, 0.1, 0.24, oak)
  pipe(k, 18.05, 1.7, grade(18, 0.3))
  gableRoof(k, g)
}

function solarFront(f: Front) {
  const { k, base, grade } = f,
    z = -0.04
  const window: Hole = { x: 26.05, y: 3.12, w: 1.14, h: 1.58 }
  const l = 23.76,
    r = W - 0.12,
    out = 1.08,
    top = 3.02
  plain(k, solar - 0.1, W, base, 2.7, z, buff.bed)
  masonry(
    k,
    z,
    [
      [solar - 0.1, 2.7],
      [W, 2.7],
      [W, stone.eave],
      [solar - 0.1, stone.eave],
    ],
    buff,
    { ...lumps, seed: 21 },
    [box(window.x, window.y, window.w, window.h)],
    [box(window.x, 2.95, 1.72, 1.98), box(solar + 0.1, 2.7, 0.7, 4)]
  )
  reveal(k, window, z, 0.16, restored)
  paned(k, window.x, window.y, window.w, window.h, {
    cols: 3,
    rows: 8,
    lights: 2,
    frame: white,
    bar: white,
    set: 0.08,
    z,
    f: 0.05,
    sill: false,
  })
  for (const s of both)
    for (let i = 0; i < 6; i++)
      k.box(
        window.x + s * (0.66 + (i % 2) * 0.05),
        3.24 + i * 0.29,
        z + 0.008,
        0.17 + (i % 2) * 0.1,
        0.275,
        0.05,
        'portland:#e2d4b0'
      )
  k.box(window.x, 4.8, z + 0.008, 1.5, 0.2, 0.05, 'portland:#e2d4b0')
  k.box(window.x, 3.05, z + 0.03, 1.4, 0.13, 0.12, 'portland:#e2d4b0')
  quoins(k, solar, z, 3, stone.eave - 0.1, -1, 'portland:#cfc3a5', 0.42, 0.26)
  k.rod(W - 0.02, 5.7, 0.14, W - 0.02, 3.1, 0.14, 0.048, black, 7)
  k.rod(solar - 0.1, 5.44, 0.32, W - 0.1, 5.44, 0.32, 0.05, black, 6)
  // White painted brick ground floor stands forward under a rubble parapet.
  const light: Hole = { x: 25.36, y: 0.8, w: 1.62, h: 1.02 }
  plain(k, l, r, base, 1.98, out, limed, [light])
  masonry(
    k,
    out,
    box((l + r) / 2, 1.98, r - l, top - 1.98),
    { bed: 'plaster:#83755e', tints: buff.tints },
    { ...slabs, h: 0.1, fill: 0.9, seed: 22 },
    [],
    [box(l + 0.2, 1.98, 0.5, 2), box(r - 0.2, 1.98, 0.5, 2)]
  )
  reveal(k, light, out, 0.1, white)
  paned(k, light.x, light.y, light.w, light.h, {
    cols: 3,
    rows: 4,
    lights: 2,
    sash: true,
    frame: white,
    bar: white,
    set: 0.05,
    z: out,
  })
  k.box(light.x, 1.9, out + 0.01, 1.84, 0.12, 0.06, limed)
  along(k, [l, 0], [l, out], (w) => plain(k, 0, w, base, top, 0, limed))
  along(k, [r, out], [r, 0], (w) => plain(k, 0, w, base, top, 0, buff.bed))
  for (let i = 0; i < 4; i++)
    for (const [x, s] of [
      [l, -1],
      [r, 1],
    ])
      k.box(
        x - s * (0.17 + (i % 2) * 0.06),
        2.12 + i * 0.26,
        out + 0.006,
        0.36 + (i % 2) * 0.12,
        0.245,
        0.03,
        'portland:#cbbfa0'
      )
  k.box((l + r) / 2, top + 0.035, out - 0.13, r - l + 0.1, 0.08, 0.38, weathered)
  k.box(l + 0.13, top + 0.035, out / 2 - 0.1, 0.34, 0.08, out - 0.1, weathered)
  facet(
    k,
    [
      [l + 0.1, 2.8, out - 0.1],
      [r, 2.8, out - 0.1],
      [r, 2.92, z],
      [l + 0.1, 2.92, z],
    ],
    [0, 1, 0],
    lead
  )
  // Ornate cream hopper in the angle with the porch.
  k.rod(W - 0.02, 1.8, out - 0.02, W - 0.02, grade(W, 1.3), out - 0.02, 0.075, cream, 8)
  k.box(W - 0.02, 1.96, out, 0.3, 0.24, 0.26, cream)
  k.box(W - 0.02, 2.1, out, 0.38, 0.06, 0.32, cream)
  k.box(W - 0.02, 1.78, out, 0.2, 0.14, 0.18, cream)
}

function dormers(k: Kit) {
  const paint =
    (x: number, w: number, sill: number, h: number, cols = 3) =>
    (z: number) => {
      paned(k, x, sill, w, h, {
        cols,
        rows: 5,
        lights: 2,
        frame: white,
        bar: '#cfccc2',
        stile: white,
        f: 0.07,
        z: z + 0.02,
        drape: 'sides',
      })
    }
  const one = (r: Range, x: number, w: number, sill: number, h: number, rise: number, cheek = '#d9d6cc') =>
    gabled(k, section(r, x), {
      x,
      w: w + 0.12,
      sill,
      head: sill + h,
      rise,
      span: [x - w / 2 - 0.16, x + w / 2 + 0.16],
      cheek,
      tint: tile,
      paint: paint(x, w, sill, h),
    })
  one(timber, 12.6, 1.0, 5.66, 1.02, 0.72)
  one(timber, 15.95, 1.0, 5.66, 1.02, 0.72)
  one(extension, 3.45, 0.94, 5.76, 0.98, 0.7)
  one(extension, 8.6, 0.94, 5.76, 0.98, 0.7)
  // The middle one is broader and stands lower, with a plaster apron.
  gabled(k, section(extension, 6.05), {
    x: 6.05,
    w: 1.72,
    sill: 5.2,
    head: 6.98,
    rise: 0.86,
    span: [5.12, 6.98],
    cheek: '#e2dfd5',
    tint: tile,
    paint: (z) => {
      plain(k, 5.19, 6.91, 5.1, 6.98, z + 0.01, plaster)
      paint(6.05, 1.3, 5.88, 1.06, 3)(z)
    },
  })
  one(stone, 26.75, 0.92, 6.72, 0.98, 0.56, '#b7a994')
  k.box(26.75, 6.62, -0.62, 0.98, 0.16, 0.08, mauve)
}

function stacks(k: Kit) {
  // Two linked shafts on the timber ridge, one set a little forward.
  for (const [x, z] of [
    [18.7, -2.72],
    [19.44, -2.44],
  ]) {
    chimney(k, { x, z, w: 0.7, d: 0.8, foot: 6.4, top: 10.35, tint: red, pots: [1, 2], pot, tall: 0.7 })
    k.box(x, 8.75, z, 0.76, 0.09, 0.86, red)
  }
  k.box(19.07, 8.2, -2.58, 0.4, 3.6, 0.5, red)
  k.box(19.05, 6.97, -1.94, 1.7, 0.05, 0.5, 'metal:#c4cad0', 0.86)
  chimney(k, {
    x: 8.4,
    z: crown(8.4),
    w: 0.66,
    d: 1.1,
    foot: 7.2,
    top: 9.95,
    tint: 'stock:#e6cbc4',
    pots: [1, 2],
    pot: 'matte:#b98a63',
    tall: 0.62,
  })
}

// Shaped gable of the later 17th century, seen through the gates on
// Northampton Street. x runs from the yard corner to the garden corner.
function shapedGable(f: Front) {
  const { k, base } = f
  along(k, [0, -6.44], [0, 0], (w) => {
    const c = w / 2
    const curve: P2[] = []
    for (let i = 0; i <= 7; i++) {
      const a = (Math.PI * i) / 14
      curve.push([1.14 * Math.sin(a), 7.04 - 1.1 * Math.cos(a)])
    }
    for (let i = 0; i <= 8; i++) {
      const a = (Math.PI * i) / 16
      curve.push([c - 0.63 - 1.22 * Math.cos(a), 7.09 + 1.33 * Math.sin(a)])
    }
    const right = curve.map(([x, y]): P2 => [w - x, y]).reverse()
    const line = [...curve, ...right]
    pierced(k, [[0, base], [w, base], ...right.slice().reverse(), ...curve.slice().reverse()], 0, mauve)
    // The rear face shows above the tiles.
    k.at(0, 0, -0.34, 0, () =>
      k.at(w, 0, 0, Math.PI, () =>
        pierced(k, [[0, 4], [w, 4], ...right.slice().reverse(), ...curve.slice().reverse()], 0, 'stock:#dccac6')
      )
    )
    // Moulded brick coping follows the curve and turns over the small steps.
    for (let i = 1; i < line.length; i++) {
      const [x, y] = line[i - 1],
        [u, v] = line[i]
      facet(
        k,
        [
          [x, y, 0],
          [u, v, 0],
          [u, v, -0.34],
          [x, y, -0.34],
        ],
        [y - v, u - x, 0],
        mauve
      )
      stroke(k, x, y + 0.02, u, v + 0.02, -0.16, 0.085, 'stock:#c9b09c', 0.46)
    }
    // Two plat bands and a soldier course between the buttresses.
    k.box(c, 5.52, 0.03, w + 0.04, 0.1, 0.1, 'stock:#f2dfcc')
    k.box(c, 5.3, 0.025, w + 0.04, 0.1, 0.09, 'stock:#dcc8b6')
    plain(k, 2.1, 4.88, 1.6, 4.5, 0.012, 'stock:#f6ead3')
    // Raking 18th-century buttresses die out under the bands.
    for (const [l, r] of [
      [0.62, 2.1],
      [w - 1.56, w - 0.02],
    ]) {
      const out = 1.3,
        top = 5.2
      const y = base
      facet(
        k,
        [
          [l, y, out],
          [r, y, out],
          [r, top, 0.03],
          [l, top, 0.03],
        ],
        [0, 0, 1],
        sooty
      )
      for (const [x, s] of [
        [l, -1],
        [r, 1],
      ])
        facet(
          k,
          [
            [x, y, 0],
            [x, y, out],
            [x, top, 0.03],
            [x, top, 0],
          ],
          [s, 0, 0],
          sooty
        )
      k.box((l + r) / 2, 5.12, 0.035, r - l, 0.22, 0.07, 'stock:#c6b8ae')
    }
    chimney(k, {
      x: c,
      z: -0.36,
      w: 1.24,
      d: 0.72,
      foot: 8.2,
      top: 10.82,
      tint: 'stock:#efe1cd',
      pots: [2, 1],
      pot: 'matte:#8a6350',
      tall: 0.58,
    })
  })
}

// Yard side. x runs from the join with the great hall to the shaped gable.
function yardFront(f: Front) {
  const { k, base, grade } = f
  along(k, [W, rear(W)], [0, rear(0)], (w) => {
    const u = (x: number) => w - x // from the garden frame
    const g = (x: number) => grade(W - x, rear(W - x) - 0.3)
    const s = u(solar)
    masonry(
      k,
      0,
      box(s / 2, base, s, stone.back - base),
      buff,
      { ...lumps, proud: 0, w: 0.24, seed: 23 },
      [],
      [box(1.2, base, 1.3, 2.4)]
    )
    // Blocked brick doorway of the 16th century beside the hall.
    plain(k, 0.75, 1.65, base, 2.0, 0.012, 'stock:#cfa89c')
    k.box(1.2, 2.06, 0.012, 1.2, 0.16, 0.05, 'stock:#bd988d')
    // The upper floor leans out over a cove. The lower wall is set back.
    const inner = -0.24
    plain(k, s, w, base, 2.2, inner, plaster)
    facet(
      k,
      [
        [s, 2.2, inner],
        [w, 2.2, inner],
        [w, 2.5, 0],
        [s, 2.5, 0],
      ],
      [0, -1, 1],
      plaster
    )
    const upper: Hole[] = [
      { x: 11.4, y: 3.0, w: 0.9, h: 1.0 },
      { x: 15.6, y: 3.0, w: 0.9, h: 1.0 },
      { x: 20.4, y: 3.1, w: 0.9, h: 1.05 },
      { x: 25.6, y: 3.1, w: 0.9, h: 1.05 },
    ]
    plain(k, s, u(joint), 2.5, timber.back, 0, plaster, upper.slice(0, 2))
    plain(k, u(joint), w, 2.5, extension.back, 0, plaster, upper.slice(2))
    const lower: Hole[] = [
      { x: 14.2, y: g(14) + 0.95, w: 0.95, h: 1.05 },
      { x: 20.9, y: g(21) + 0.95, w: 0.95, h: 1.05 },
    ]
    for (const o of upper) {
      reveal(k, o, 0, 0.05, white)
      paned(k, o.x, o.y, o.w, o.h, { cols: 2, rows: 3, lights: 2, frame: white, bar: white, f: 0.05, z: 0.015 })
    }
    for (const o of lower)
      paned(k, o.x, o.y, o.w, o.h, {
        cols: 2,
        rows: 3,
        lights: 2,
        frame: white,
        bar: white,
        f: 0.06,
        z: inner + 0.02,
      })
    // Raised lines of the old pargeted panels, in two heights.
    for (let i = 0; i < 7; i++) {
      const a = 9.3 + i * 1.42,
        b = a + 1.24
      for (const [y0, y1, z, gaps] of [
        [2.68, 4.1, 0, upper],
        [0.75, 2.0, inner, lower],
      ] as const) {
        if (gaps.some((o) => o.x + o.w / 2 > a - 0.1 && o.x - o.w / 2 < b + 0.1)) continue
        if (z && [10.2, 23.6].some((x) => x + 0.8 > a && x - 0.8 < b)) continue
        for (const y of [y0, y1]) k.box((a + b) / 2, y, z + 0.006, b - a, 0.045, 0.024, plaster)
        for (const x of [a, b]) k.box(x, (y0 + y1) / 2, z + 0.006, 0.045, y1 - y0, 0.024, plaster)
      }
    }
    k.box((s + w) / 2, g(18) + 0.05, inner + 0.03, w - s, 0.34, 0.09, 'plaster:#b5b1a8')
    // Two timber doorcases with pilasters. The south one is blocked.
    for (const [x, open] of [
      [10.2, false],
      [23.6, true],
    ] as const) {
      const y = g(x)
      if (open) door(k, x, y + 0.03, 0.9, y + 2.0, 'enamel:#20302a', { z: inner, frame: white, knob: -1 })
      else plain(k, x - 0.5, x + 0.5, y, y + 2.02, inner + 0.01, '#dcd8cc')
      for (const t of both) {
        k.box(x + t * 0.64, y + 1.02, inner + 0.05, 0.19, 2.04, 0.12, white)
        k.box(x + t * 0.64, y + 1.1, inner + 0.112, 0.09, 1.5, 0.01, '#d8d5cb')
      }
      k.box(x, y + 2.14, inner + 0.07, 1.52, 0.2, 0.16, white)
      k.box(x, y + 2.27, inner + 0.15, 1.68, 0.07, 0.34, 'metal:#8e9496')
    }
    // Gutters and pipes.
    k.rod(s, 4.02, 0.34, u(joint), 4.02, 0.34, 0.052, black, 6)
    k.rod(u(joint), 4.44, 0.34, w, 4.44, 0.34, 0.052, black, 6)
    k.rod(0.2, 5.44, 0.34, s, 5.44, 0.34, 0.052, black, 6)
    for (const x of [9.1, 19.05, 28.3]) {
      k.rod(x, x > 19.1 ? 4.4 : 4.0, 0.3, x, 3.6, 0.07, 0.04, cream, 6)
      k.rod(x, 3.62, 0.07, x, 2.5, 0.07, 0.04, cream, 6)
      k.rod(x, 2.52, 0.07, x, 2.16, inner + 0.08, 0.04, cream, 6)
      k.rod(x, 2.18, inner + 0.08, x, g(x), inner + 0.08, 0.04, cream, 6)
    }
    southBay(k, s)
    // Three flat-topped dormers with dark lead cheeks.
    const flip = (r: Range, x: number): Section => {
      const [a, b, c] = section(r, W - x),
        z = rear(W - x)
      return [
        [z - c[0], c[1]],
        [z - b[0], b[1]],
        [z - a[0], a[1]],
      ]
    }
    for (const [r, x, sill] of [
      [timber, 17.7, 5.35],
      [extension, 20.1, 5.6],
      [extension, 27.1, 6.15],
    ] as const)
      flat(k, flip(r, x), {
        x,
        w: 1.06,
        sill,
        head: sill + 0.95,
        cheek: 'metal:#676d73',
        tint: tile,
        cover: 'metal:#7c8389',
        fall: 0.16,
        paint: (z) => {
          paned(k, x, sill, 1.0, 0.95, {
            cols: 2,
            rows: 3,
            lights: 2,
            frame: white,
            bar: white,
            f: 0.07,
            z: z + 0.02,
          })
        },
      })
  })
}
// Gabled and jettied south bay, white, with a small casement.
function southBay(k: Kit, s: number) {
  const l = s + 0.05,
    r = s + 3.55,
    m = (l + r) / 2,
    z = 0.42,
    eave = 4.35,
    peak = 6.8,
    slope = (peak - eave) / ((r - l) / 2)
  const window: Hole = { x: m, y: 3.05, w: 1.1, h: 1.1 }
  pierced(
    k,
    [
      [l, 2.42],
      [r, 2.42],
      [r, eave],
      [m, peak],
      [l, eave],
    ],
    z,
    plaster,
    [
      [
        [window.x - 0.55, 3.05],
        [window.x + 0.55, 3.05],
        [window.x + 0.55, 4.15],
        [window.x - 0.55, 4.15],
      ],
    ]
  )
  reveal(k, window, z, 0.05, white)
  paned(k, window.x, window.y, window.w, window.h, {
    cols: 2,
    rows: 4,
    lights: 2,
    frame: white,
    bar: white,
    f: 0.05,
    z: z + 0.015,
  })
  for (const t of both) {
    const x = t < 0 ? l : r
    along(k, t < 0 ? [x, -0.3] : [x, z], t < 0 ? [x, z] : [x, -0.3], (w) =>
      plain(k, 0, w, 2.42, eave, 0, plaster)
    )
    const x1 = x + t * 0.16,
      low = eave - 0.16 * slope
    // The roof runs back to the ridge of the range behind.
    tiled(
      k,
      [
        [x1, low + 0.05, z + 0.18],
        [m, peak + 0.05, z + 0.18],
        [m, peak + 0.05, rearSlope(peak) - 0.12],
        [x1, low + 0.05, Math.min(z - 0.1, rearSlope(low) - 0.12)],
      ],
      tile,
      { open: [0, 3] }
    )
    stroke(k, x1, low, m, peak - 0.04, z + 0.14, 0.14, white, 0.05)
  }
  k.rod(m, peak + 0.06, z + 0.18, m, peak + 0.06, rearSlope(peak), 0.075, ridgeTile, 6)
  soffit(
    k,
    [
      [l, z],
      [r, z],
      [r, -0.3],
      [l, -0.3],
    ],
    2.43,
    '#b9b2a2'
  )
  k.box(m, 2.46, z + 0.015, r - l + 0.04, 0.12, 0.08, white)
}
// Depth of the rear tiles of the timber range behind its wall, at a height.
function rearSlope(y: number) {
  const x = 21.5
  return (-(y - timber.back) * (crown(x) - rear(x))) / (timber.ridge - timber.back)
}

const mertonHall: BuildingDetail = {
  id: 'w136442240',
  name: 'Merton Hall',
  partOf: 'w136442241',
  view: [-326, -692, -311, -665, 4.5],
  wall: plaster,
  roof: tile,
  eaves: 4.5,
  roofRise: 3.8,
  mass(k: Kit, b: Feature) {
    front(k, b, 3, 0, (f) => {
      extensionFront(f)
      studdedRange(f)
      newGable(f)
      oldGable(f)
      solarFront(f)
      shapedGable(f)
      yardFront(f)
      slopes(k, extension)
      slopes(k, timber)
      crossGable(k, extension, joint, 4, 1, 'matte:#5d4c42')
      solarRoof(k)
      dormers(k)
      stacks(k)
    })
    return true
  },
}
export default mertonHall
