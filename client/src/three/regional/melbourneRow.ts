import type { Feature } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { lantern } from './earlStreetParts'
import { archRing, flatArch, houseSash } from './jesusLaneHouses'
import {
  archedDoor,
  both,
  brick,
  door,
  downpipe,
  flight,
  gable,
  gault,
  lead,
  pairs,
  sill,
  sixes,
  sooty,
  stack,
  wall,
} from './parkerParts'
import {
  bay,
  houses,
  mainDepth,
  pathLevel,
  rearRooms,
  rowAt,
  rowFrom,
  rowSites,
  rowYaw,
  type RowHouse,
} from './melbourneRowPlan'
import { slope } from './wesleyCourt'

// 1 to 16 Melbourne Place, a terrace of about 1850 behind front gardens on a footpath.
// North end: https://www.geograph.org.uk/photo/1257487 and /1257490 (17 February 2009).
// 2 and 3: /3986400 (15 March 2014) and /7873700 (28 July 2023). 6 to 8: /3986410
// (15 March 2014). No. 9: /7655081 (19 November 2023). The rear is an estimate within the
// 2022 height survey.
const slates = 'slate:#8b8c90',
  glass = 'glass:#354153',
  white = 'paintedStock:#ecebe5',
  pale = '#ece9df',
  red = '#b0583e',
  buff = '#c9a878'
const finish = { gault, dark: 'stock:#a4a5a0', white, white2: white }
/** Floor of every front door above the path. */
const floor = 0.3

type Look = { eaves: number; upper: [number, number]; lower: [number, number]; crown: number }
const look = ({ no }: RowHouse): Look => {
  if (no === 16) return { eaves: 5.85, upper: [3.85, 5.4], lower: [1.05, 2.75], crown: 2.8 }
  if (no > 12) return { eaves: 6.7, upper: [4.5, 6.15], lower: [1.15, 3], crown: 2.95 }
  if (no > 10) return { eaves: 6.15, upper: [4.1, 5.7], lower: [1.1, 2.85], crown: 2.85 }
  if (no === 10) return { eaves: 6.2, upper: [4.05, 5.75], lower: [1.1, 3], crown: 3.05 }
  if (no > 7) return { eaves: 6.65, upper: [4.15, 5.8], lower: [1.2, 2.95], crown: 2.75 }
  return { eaves: 5.8, upper: [3.85, 5.4], lower: [1.1, 2.75], crown: 2.75 }
}

/** Front wall of one house with its openings. */
function front(k: Kit, h: RowHouse, base: number, foot: (x: number) => number) {
  const w = h.r - h.l,
    { eaves, upper, lower, crown } = look(h),
    tint = finish[h.wall],
    wide = h.wide ?? 1.02,
    narrow = h.no === 10 ? 1.1 : 0.92,
    painted = h.wall === 'white'
  const ups = h.upper.map((x) => opening(x, h.wide && x > 2 ? h.wide : narrow, ...upper, 0.12)),
    downs = h.lower.map((x) => opening(x, wide, ...lower, 0.12)),
    wall1 = opening(h.door.at, h.no === 10 ? 1.12 : 0.98, floor, crown, h.no === 10 ? 0.26 : 0.17)
  const cellar = h.cellar ? [opening(h.cellar, 1.05, -0.12, 0.42, 0.12)] : []
  const style = {
    ...(h.wide ? { columns: 4, rows: 2 } : sixes),
    glass,
    trim: '#f0eee7',
    sill: painted ? '#efede5' : sill,
  }
  brick(k, [h.l, 0], [h.r, 0], base, eaves, tint, [...ups, ...downs, ...cellar, wall1])
  k.at(h.l, 0, 0, 0, () => {
    for (const o of [...ups, ...downs]) {
      houseSash(k, o, style)
      if (!painted) flatArch(k, o, 0.25, 0.1, 'stock:#cbbd93')
    }
    for (const o of cellar) houseSash(k, o, { columns: 3, rows: 1, glass, sill })
    const d = h.door
    if (d.square) {
      door(k, wall1, d.tint, { light: h.no === 7 ? 0.24 : 0.02, bars: 2 })
      if (!painted) flatArch(k, wall1, 0.25, 0.1, 'stock:#cbbd93')
    } else {
      archedDoor(k, wall1, tint, d.tint, { ribs: d.fan ? 5 : 0, impost: pale, wide: h.no === 10 ? 0.3 : 0.24 })
      if (!painted && !d.surround)
        archRing(k, wall1.x, crown - wall1.w / 2, wall1.w / 2, wall1.w / 2, 0.22, 0.008, 'stock:#cbbd93')
    }
    if (d.surround) surround(k, wall1, !!d.square)
    if (d.fan && h.no === 2) doorLights(k, wall1)
    if (d.lamp) lantern(k, wall1.x + (d.square && h.no === 7 ? 0 : 0.8), crown + 0.4, 0)
    // Steps up from the garden, with thin handrails at the houses that have a sunk area.
    const y = foot(h.l + d.at)
    if (floor - y > 0.08) flight(k, d.at, 1.2, 0.16, floor - 0.02, y, 0.3, 'stone:#b5ac9b')
    if (h.cellar)
      for (const s of both) {
        const x = d.at + s * 0.6
        for (const z of [0.15, 1.05])
          k.box(x, (y + floor + 0.85) / 2, z, 0.03, floor + 0.85 - y, 0.03, 'metal:#1f2122')
        k.box(x, floor + 0.85, 0.6, 0.03, 0.03, 0.95, 'metal:#1f2122')
        for (let i = 1; i < 7; i++)
          k.box(x, (y + floor + 0.8) / 2, 0.15 + i * 0.13, 0.014, floor + 0.8 - y, 0.014, 'metal:#1f2122')
      }
  })
}

/** Wide white painted frame around the doors of 8, 9 and 10. */
function surround(k: Kit, o: Opening, square: boolean) {
  const a = o.w / 2,
    spring = square ? o.head : o.head - a
  for (const s of both)
    k.box(o.x + s * (a + 0.13), (o.sill + spring) / 2, 0.025, 0.24, spring - o.sill, 0.05, pale)
  if (square) {
    k.box(o.x, o.head + 0.12, 0.025, o.w + 0.5, 0.26, 0.05, pale)
    k.box(o.x, o.head + 0.27, 0.07, o.w + 0.66, 0.07, 0.16, pale)
  } else archRing(k, o.x, spring, a, a, 0.25, 0.03, pale)
}

/** Glass set into the upper half of the door of No. 2, with a small fan at its top. */
function doorLights(k: Kit, o: Opening) {
  const z = -o.depth + 0.055,
    top = o.head - o.w / 2 - 0.3
  for (const s of both)
    for (let i = 0; i < 3; i++) panel(k, o.x + s * 0.17, top - 0.3 - i * 0.24, z, 0.2, 0.2, 'glass:#4a5a62')
  for (let i = 0; i < 8; i++) {
    const [t, u] = [i, i + 1].map((j) => (j * Math.PI) / 8)
    k.tri(
      [o.x, top - 0.15, z],
      [o.x + 0.3 * Math.cos(t), top - 0.15 + 0.26 * Math.sin(t), z],
      [o.x + 0.3 * Math.cos(u), top - 0.15 + 0.26 * Math.sin(u), z],
      'glass:#4a5a62'
    )
  }
}

/** Two-storey canted bay of No. 6, in painted stucco under a cornice. */
function cantedBay(k: Kit, l: number, base: number) {
  const { at, half, front: f, out } = bay,
    x = l + at,
    top = 5.62,
    stucco = 'enamel:#dfe0d8'
  const line: [number, number][] = [
    [x - half, 0],
    [x - f, out],
    [x + f, out],
    [x + half, 0],
  ]
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = i === 1 ? 1.3 : w - 0.34
    brick(
      k,
      a,
      b,
      base,
      top,
      stucco,
      [opening(w / 2, n, 1, 2.75, 0.1), opening(w / 2, n, 3.7, 5.2, 0.1)],
      (o) => houseSash(k, o, { columns: i === 1 ? 3 : 1, rows: 2, glass, trim: '#f0eee7', sill: pale })
    )
    wall(k, a, b, () => {
      for (const [y, h, d] of [
        [3.18, 0.16, 0.1],
        [5.36, 0.12, 0.12],
        [5.56, 0.14, 0.26],
      ])
        k.box(0, y, d / 2 - 0.02, w + d * 0.7, h, d, pale)
    })
  })
  const y = top + 0.05
  k.tri([line[0][0], y, 0], [line[1][0], y, out], [line[2][0], y, out], lead)
  k.tri([line[0][0], y, 0], [line[2][0], y, out], [line[3][0], y, 0], lead)
}

type Roof = { l: number; r: number; eaves: number; ridge: number; at: number; rear: number }
const roofs: Roof[] = [
  { l: 0.15, r: 7.3, eaves: 5.85, ridge: 6.95, at: 2.8, rear: 5.35 },
  { l: 7.3, r: 16.2, eaves: 6.7, ridge: 7.95, at: 3.2, rear: 6 },
  { l: 16.2, r: 20.65, eaves: 6.7, ridge: 7.95, at: 3.2, rear: 6 },
  { l: 20.65, r: 29.55, eaves: 6.15, ridge: 7.6, at: 3.1, rear: 5.75 },
  { l: 29.55, r: 40.45, eaves: 6.2, ridge: 7.2, at: 2.4, rear: 4.5 },
  { l: 49.55, r: 1000, eaves: 5.8, ridge: 7.65, at: 3, rear: 5.65 },
]

/** Slates over a stretch of the row, with party gables where a neighbour is lower. */
function roof(k: Kit, a: number, b: number, { eaves, ridge, at, rear }: Roof, tint: string, base: number) {
  const d = mainDepth((a + b) / 2),
    o = 0.2,
    s = (ridge - eaves) / at,
    t = (ridge - rear) / (d - at)
  slope(k, slates, [a, eaves + 0.03 - s * o, o], [b, eaves + 0.03 - s * o, o], [b, ridge, -at], [a, ridge, -at])
  slope(k, slates, [b, rear - t * o, -d - o], [a, rear - t * o, -d - o], [a, ridge, -at], [b, ridge, -at])
  k.rod(a, ridge + 0.03, -at, b, ridge + 0.03, -at, 0.075, 'slate:#77767a', 6)
  gable(
    k,
    [b, 0],
    [b, -d],
    base,
    [
      [0, eaves],
      [at, ridge - 0.02],
      [d, rear],
    ],
    tint
  )
  gable(
    k,
    [a, -d],
    [a, 0],
    base,
    [
      [0, rear],
      [d - at, ridge - 0.02],
      [d, eaves],
    ],
    tint
  )
  // Dark gutter and boards along the front.
  k.box((a + b) / 2, eaves - 0.06, 0.06, b - a, 0.16, 0.12, '#3b3a37')
  k.box((a + b) / 2, eaves - 0.01, 0.2, b - a, 0.1, 0.11, 'metal:#2b2b2a')
}

/** Rear wall of a stretch and the lower rooms behind it. */
function rear(k: Kit, a: number, b: number, eaves: number, base: number) {
  const d = mainDepth((a + b) / 2),
    n = Math.max(1, Math.round((b - a) / 2.5))
  const xs = Array.from({ length: n }, (_, i) => ((i + 0.5) * (b - a)) / n)
  const holes = [
    ...(eaves > 5 ? xs.map((x) => opening(x, 0.9, 3.7, Math.min(5.2, eaves - 0.3), 0.12)) : []),
    ...xs.map((x, i) => (i % 2 ? opening(x, 0.86, 0.05, 2.15, 0.12) : opening(x, 1, 0.95, 2.4, 0.12))),
  ]
  brick(k, [b, -d], [a, -d], base, eaves, sooty, holes, (o) =>
    o.sill < 0.5 ? door(k, o, 'enamel:#3a4a44') : houseSash(k, o, { ...sixes, glass, sill })
  )
  for (const [l, r, back, e] of rearRooms) {
    if (l < a - 0.01 || r > b + 0.01 || back < d + 0.2) continue
    const w = back - d,
      light = (o: Opening) => houseSash(k, o, { ...pairs, glass, sill })
    const side = w > 2 ? [opening(w / 2, 0.95, 0.95, 2.3, 0.12)] : []
    brick(k, [r, -d], [r, -back], base, e, sooty, side, light)
    brick(k, [l, -back], [l, -d], base, e, sooty)
    brick(k, [r, -back], [l, -back], base, e, sooty, [opening((r - l) / 2, 1.05, 0.95, 2.4, 0.12)], light)
    const c = (l + r) / 2,
      y = e + Math.min(1.1, (r - l) * 0.32),
      o = 0.12
    slope(k, slates, [l - o, e - 0.03, -back - o], [l - o, e - 0.03, -d], [c, y, -d], [c, y, -back - o])
    slope(k, slates, [r + o, e - 0.03, -d], [r + o, e - 0.03, -back - o], [c, y, -back - o], [c, y, -d])
    gable(
      k,
      [r, -back],
      [l, -back],
      e - 0.02,
      [
        [0, e],
        [c - l, y - 0.04],
        [r - l, e],
      ],
      sooty
    )
  }
}

/** Stacks on the party lines: place along the row, distance back, width, depth, top and pots. */
const stacks: [number, number, number, number, number, string[]][] = [
  [11.75, 3.7, 0.7, 1.7, 8.75, [buff, buff, buff, red]],
  [16.2, 3.6, 0.7, 1.4, 8.7, [buff, buff, buff]],
  [20.65, 3.4, 0.7, 1.3, 8.6, [buff, red, buff]],
  [29.55, 2.6, 0.75, 1.5, 8.6, [red, buff, red]],
  [40.45, 2.4, 0.7, 1.2, 8, [buff, buff]],
  [45, 1.6, 0.7, 1.4, 7.9, [buff, red, red, buff]],
  [49.55, 3.4, 0.8, 1.7, 8.7, ['#5c4a42', '#5c4a42', buff]],
  [59.89, 3.6, 0.75, 1.5, 8.75, [red, buff, buff]],
  [70.23, 3, 0.8, 1.4, 8.8, [red, red, red]],
  [80.57, 3, 0.75, 1.4, 8.7, [red, buff, red]],
]

export function melbourneRow(k: Kit, site: Feature) {
  const [from, to] = rowSites[site.id],
    level = foundationLevel(site),
    street = k.scope === 'district',
    lift = street ? pathLevel - level : 0,
    base = -0.55
  /** Ground in front of a door, from the level of the path. */
  const foot = (x: number) => (street ? walkHeight(...rowAt(x, 0.6)) - pathLevel : 0)
  k.at(rowFrom[0], lift, rowFrom[1], rowYaw, () => {
    const list = houses.filter((h) => h.l > from - 0.1 && h.r < to + 0.1)
    for (const h of list) {
      front(k, h, base, foot)
      if (h.bay) cantedBay(k, h.l, base)
    }
    for (const r of roofs) {
      const [a, b] = [Math.max(r.l, from), Math.min(r.r, to)]
      if (b - a < 0.2) continue
      const end = list.find((h) => h.wall === 'white' && (h.no === 16 || h.no === 1))
      roof(k, a, b, r, end ? white : gault, base)
      rear(k, a, b, r.rear, base)
    }
    if (from > 40 && from < 45) flatRoof(k, from, to, base)
    for (const [x, back, w, d, top, pots] of stacks) {
      if (x < from + 0.3 || x > to + 0.3) continue
      stack(
        k,
        [Math.min(x, to - w / 2), -back],
        [w, d],
        5.6,
        top,
        x > 70 || x < 13 ? 'stock:#c3bfae' : gault,
        pots,
        0.62
      )
    }
    // Rainwater pipes stand on every second party line.
    for (const h of list) if (h.no % 2 || h.no === 16) downpipe(k, h.r - 0.12, 0, -0.1, look(h).eaves - 0.15)
  })
}

/** 8 and 9 end in a plain parapet with a leaded roof behind it. */
function flatRoof(k: Kit, a: number, b: number, base: number) {
  const top = 6.65,
    y = 6.2,
    d = mainDepth((a + b) / 2),
    c = 'stone:#b3ac9c',
    dark = finish.dark
  rear(k, a, b, 6.3, base)
  brick(k, [b, 0], [b, -d], base, top, dark)
  brick(k, [a, -d], [a, 0], base, top, dark)
  k.box((a + b) / 2, top + 0.04, -0.12, b - a + 0.06, 0.09, 0.34, c)
  for (const x of [a + 0.12, b - 0.12, (a + b) / 2]) k.box(x, top + 0.03, -d / 2, 0.3, 0.09, d, c)
  // Inner faces of the parapets.
  brick(k, [b, -0.24], [a, -0.24], y - 0.05, top, dark)
  brick(k, [a + 0.24, 0], [a + 0.24, -d], y - 0.05, top, dark)
  brick(k, [b - 0.24, -d], [b - 0.24, 0], y - 0.05, top, dark)
  const p: Point[] = [
    [a, y, 0],
    [b, y, 0],
    [b, y, -d],
    [a, y, -d],
  ]
  k.tri(p[0], p[1], p[2], lead)
  k.tri(p[0], p[2], p[3], lead)
}
