import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import {
  black,
  box,
  dormer,
  door,
  fascia,
  frontHole,
  gault,
  gutter,
  house,
  hung,
  iron,
  joinery,
  lead,
  oldTile,
  pierced,
  pipe,
  shopfront,
  stack,
  white,
  type Face,
  type Hole,
  type Part,
  type Quad,
  type Section,
} from '../regional/kingStreetSouth'
import { plate } from '../regional/magdaleneRiver'
import { leaf } from '../regional/quaysideParts'
import { strip } from '../regional/wallFrame'
import { elevation, mix } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 70 to 84 King Street: eight small houses of the early nineteenth century, each with its
// own walls, windows and tiles, and the wings behind them on the footpath of Christ's Pieces.
// Street fronts from photographs of 22 February 2008, 17 October 2015, 16 July 2023 and
// 3 February 2026, the backs from views of 22 February 2008, 13 December 2012 and 23 March 2019.
// https://www.geograph.org.uk/photo/709747
// https://www.geograph.org.uk/photo/4881868
// https://www.geograph.org.uk/photo/7807531
// https://www.geograph.org.uk/photo/8246645
// https://www.geograph.org.uk/photo/709710
// https://www.geograph.org.uk/photo/3257955
// https://www.geograph.org.uk/photo/6094941
// The party lines are estimates from the photographs, the roofs follow the 2022 surface.
const sides = [-1, 1],
  yellow = 'stock:#f4f1d4',
  pink = 'stock:#f2dccb',
  redTile = 'plain:#7c5944',
  brownTile = 'plain:#6e5644',
  wingTile = 'plain:#8a5d47',
  slate = 'slate:#6f747b',
  felt = 'felt:#66686a',
  bronze = '#43322a',
  doorBlue = '#27427f',
  oxblood = 'enamel:#7c1f28',
  navy = 'enamel:#1f2d50',
  shopWhite = '#d9d3c4'

// A place is given by its distance along the street front from the pub, and by its depth.
const east: Vec2 = [523.1, -364.1],
  bend: Vec2 = [500.7, -366.4],
  west: Vec2 = [481.2, -369.2],
  first = Math.hypot(east[0] - bend[0], east[1] - bend[1]),
  second = Math.hypot(bend[0] - west[0], bend[1] - west[1])
const lean: Vec2[] = [
  [-0.103, 0.995],
  [-0.122, 0.9925],
  [-0.267, 0.9637],
]
const rear: Vec2[] = [
  [521.7, -350.6],
  [496.2, -354.4],
  [483.6, -356],
  [478.1, -358],
]
const across = (s: number): [Vec2, Vec2] =>
  s <= first
    ? [mix(east, bend, s / first), mix(lean[0], lean[1], s / first)]
    : [mix(bend, west, (s - first) / second), mix(lean[1], lean[2], (s - first) / second)]
const at = (s: number, d: number): Vec2 => {
  const [[x, z], [u, v]] = across(s)
  return [x + u * d, z + v * d]
}
/** Where a party line meets the mapped back. */
function out(s: number): Vec2 {
  const [[x, z], [u, v]] = across(s)
  for (let i = 1; i < rear.length; i++) {
    const [[a, b], [c, d]] = [rear[i - 1], rear[i]],
      [ex, ez] = [c - a, d - b],
      det = u * -ez + v * ex,
      t = ((a - x) * -ez + (b - z) * ex) / det,
      f = (u * (b - z) - v * (a - x)) / det
    if (f >= -0.02 && f <= 1.02) return [x + u * t, z + v * t]
  }
  return at(s, 12)
}
const ends = [0, 5.6, 11.2, 16.8, first, first + 4.8, first + 9.6, first + 14.6, first + second],
  deep = 6.2

const roofLine = (eaves: number, ridge: number): Section => [
  [0, eaves],
  [1.35, 7.1],
  [3.15, ridge],
  [deep, 5.3],
]

type Front = {
  no: number
  wall: string
  eaves: number
  tile: string
  windows: Hole[]
  shop: (l: number, r: number) => { parts: Part[]; paint: string; frame?: string; head?: number; l: number }
  board: string
  more?: (k: Kit, f: Face) => void
}
const sash = (x: number, w = 0.88, h = 1.42, sill = 3.52): Hole => ({ x, sill, w, h })

const fronts: Front[] = [
  {
    no: 84,
    wall: white,
    eaves: 5.4,
    tile: oldTile,
    windows: [sash(-0.25, 0.92, 1.5, 3.45)],
    board: 'enamel:#26282a',
    shop: (l, r) => ({
      l: l + 0.06,
      paint: 'enamel:#26282a',
      frame: joinery,
      parts: [
        { to: l + 0.3, kind: 'pier' },
        { to: l + 2.05, kind: 'glass', sill: 0.68 },
        { to: l + 2.2, kind: 'pier' },
        { to: l + 3.12, kind: 'door' },
        { to: l + 3.27, kind: 'pier' },
        { to: r - 0.32, kind: 'glass', sill: 0.68, lights: 2 },
        { to: r - 0.08, kind: 'pier' },
      ],
    }),
    more(k, { w }) {
      hung(k, fronts[0].windows[0], 3, 2)
      dormer(k, [-0.2, 5.98, -0.42], 1.0, 0.86, 1.1, { rows: 3 })
      pipe(k, w / 2 - 0.02, 0.1, 5.2)
      // Bracket of a hanging sign.
      k.box(1.35, 4.35, 0.42, 0.03, 0.03, 0.8, iron)
      k.box(1.35, 3.98, 0.48, 0.03, 0.62, 0.62, 'enamel:#26324a')
    },
  },
  {
    no: 82,
    wall: white,
    eaves: 5.3,
    tile: redTile,
    windows: [sash(-1.3), sash(1.3)],
    board: 'enamel:#475a7c',
    shop: (l, r) => ({
      l: l + 0.08,
      paint: 'enamel:#475a7c',
      parts: [
        { to: l + 0.32, kind: 'pier' },
        { to: l + 1.24, kind: 'door' },
        { to: l + 1.42, kind: 'pier' },
        { to: r - 0.32, kind: 'glass', sill: 0.62, lights: 3 },
        { to: r - 0.08, kind: 'pier' },
      ],
    }),
    more(k, { w }) {
      for (const o of fronts[1].windows) hung(k, o, 1, 1)
      pipe(k, w / 2 - 0.05, 0.1, 5.1)
    },
  },
  {
    no: 80,
    wall: white,
    eaves: 5.3,
    tile: redTile,
    windows: [sash(-1.25), sash(1.25)],
    board: shopWhite,
    shop: (l, r) => ({
      l: l + 0.1,
      paint: shopWhite,
      parts: [
        { to: l + 0.34, kind: 'pier', paint: oxblood },
        { to: l + 2.1, kind: 'glass', sill: 0.52 },
        { to: l + 2.98, kind: 'door' },
        { to: r - 0.38, kind: 'glass', sill: 0.52, lights: 2 },
        { to: r - 0.12, kind: 'pier', paint: oxblood },
      ],
    }),
    more(k) {
      for (const o of fronts[2].windows) hung(k, o, 1, 1)
      // Lamp bracket over a hanging sign, whose name changes with the shop.
      k.box(2.1, 4.75, 0.45, 0.03, 0.03, 0.86, iron)
      k.box(2.1, 4.2, 0.52, 0.03, 0.95, 0.62, '#dcd6c4')
      for (const s of sides) k.box(2.1 + s * 0.2, 4.78, 0.62, 0.22, 0.09, 0.16, iron, 0, 0, s * 0.5)
    },
  },
  {
    no: 78,
    wall: white,
    eaves: 5.55,
    tile: oldTile,
    windows: [sash(-1.15, 1.08, 1.5, 3.45), sash(1.15, 1.08, 1.5, 3.45)],
    board: shopWhite,
    shop: (l, r) => ({
      l: l + 0.1,
      paint: shopWhite,
      parts: [
        { to: l + 0.36, kind: 'pier', paint: oxblood },
        { to: r - 1.75, kind: 'glass', sill: 0.48, lights: 2 },
        { to: r - 0.88, kind: 'door' },
        { to: r - 0.4, kind: 'glass', sill: 0.48 },
        { to: r - 0.14, kind: 'pier', paint: oxblood },
      ],
    }),
    more(k, { w }) {
      for (const o of fronts[3].windows) {
        // White cross casements under a thin hood, leaded in the top lights.
        const { x, sill, w: wide, h } = o,
          bar = sill + 0.92,
          half = wide / 2
        for (const s of sides) {
          leaf(k, x + s * half * 0.5, (sill + bar) / 2, -0.07, half - 0.03, bar - sill, 1, 1, joinery, 0.055)
          leaf(
            k,
            x + s * half * 0.5,
            (bar + sill + h) / 2,
            -0.07,
            half - 0.03,
            sill + h - bar,
            3,
            3,
            joinery,
            0.05
          )
        }
        k.box(x, sill + h / 2, -0.045, 0.09, h, 0.09, joinery)
        k.box(x, bar, -0.045, wide, 0.09, 0.09, joinery)
        k.box(x, sill - 0.05, 0.03, wide + 0.22, 0.08, 0.18, joinery)
        k.box(x, sill + h + 0.05, 0.03, wide + 0.16, 0.05, 0.12, joinery)
      }
      dormer(k, [0.05, 5.95, -0.22], 1.62, 1.12, 1.3, { rows: 1 })
      pipe(k, -w / 2 + 0.06, 0.1, 5.4, '#d9d6cc')
      // Tiled plinth in white.
      k.box(-0.6, 0.2, 0.034, 3.2, 0.3, 0.012, 'enamel:#d9d8d2')
    },
  },
  {
    no: 76,
    wall: gault,
    eaves: 5.35,
    tile: redTile,
    windows: [sash(-1.05, 0.98, 1.4), sash(1.12, 0.98, 1.4)],
    board: shopWhite,
    shop: (l, r) => ({
      l: l + 0.12,
      paint: shopWhite,
      parts: [
        { to: l + 0.32, kind: 'pier' },
        { to: l + 1.2, kind: 'door' },
        { to: l + 1.36, kind: 'pier' },
        { to: r - 0.36, kind: 'glass', sill: 0.7, lights: 3 },
        { to: r - 0.14, kind: 'pier' },
      ],
    }),
    more(k, { w }) {
      for (const o of fronts[4].windows) hung(k, o, 1, 1, { sill: '#ebe8df' })
      for (const x of [-0.95, 1.05]) dormer(k, [x, 6.1, -0.52], 0.95, 0.84, 1.1)
      pipe(k, w / 2 - 0.05, 0.1, 5.2)
    },
  },
  {
    no: 74,
    wall: gault,
    eaves: 5.35,
    tile: brownTile,
    windows: [sash(-0.35, 0.8, 1.45)],
    board: 'enamel:#1f2022',
    shop: (l, r) => ({
      l: l + 0.14,
      paint: 'enamel:#1f2022',
      frame: joinery,
      parts: [
        { to: l + 0.36, kind: 'pier' },
        { to: r - 1.42, kind: 'glass', sill: 0.64, lights: 3 },
        { to: r - 1.26, kind: 'pier' },
        { to: r - 0.36, kind: 'door' },
        { to: r - 0.14, kind: 'pier' },
      ],
    }),
    more(k, { w }) {
      hung(k, fronts[5].windows[0], 2, 2)
      dormer(k, [-0.3, 5.98, -0.42], 0.82, 1.08, 1.4, { lights: 1, rows: 2 })
      pipe(k, w / 2 - 0.05, 3.2, 5.2)
      // Barber's pole.
      const x = -w / 2 + 0.1
      k.box(x, 2.95, 0.12, 0.05, 0.05, 0.24, iron)
      k.cyl(x, 2.85, 0.24, 0.075, 0.075, 0.72, '#ece9e0', 10)
      for (let i = 0; i < 4; i++)
        k.cyl(x, 2.58 + i * 0.18, 0.24, 0.079, 0.079, 0.06, i % 2 ? '#2f4f96' : '#b02a2c', 10)
      k.ball(x, 3.27, 0.24, 0.085, 0.085, 0.085, '#e8e2cc')
    },
  },
  {
    no: 72,
    wall: white,
    eaves: 5.45,
    tile: oldTile,
    windows: [sash(0.1, 0.84, 1.45)],
    board: navy,
    shop: (l, r) => ({
      l: l + 0.12,
      paint: shopWhite,
      parts: [
        { to: l + 0.36, kind: 'pier' },
        { to: l + 1.26, kind: 'door' },
        { to: l + 1.42, kind: 'pier' },
        { to: r - 0.4, kind: 'glass', sill: 0.6, lights: 2 },
        { to: r - 0.14, kind: 'pier' },
      ],
    }),
    more(k) {
      hung(k, fronts[6].windows[0], 3, 2)
      dormer(k, [0.1, 6, -0.4], 0.88, 0.98, 1.3, { lights: 1, rows: 2 })
      const lettering = { border: false, weight: 600, height: 0.82, tracking: 0.04, pixelsPerMetre: 320 }
      k.sign(0, 2.8, 0.144, 3.5, 0.34, 'CAMBRIDGE STRINGS', 'transparent', '#f1eee4', 0, lettering)
      k.box(-1.55, 4.02, 0.5, 0.03, 0.03, 0.96, iron)
      k.box(-1.55, 3.66, 0.6, 0.03, 0.64, 0.74, '#efede6')
      for (const s of sides)
        for (const [i, text] of ['CAMBRIDGE', 'STRINGS'].entries())
          k.sign(
            -1.55 + s * 0.018,
            3.74 - i * 0.17,
            0.6,
            0.66,
            0.15,
            text,
            '#efede6',
            '#2b2f3a',
            (s * Math.PI) / 2,
            {
              ...lettering,
              pixelsPerMetre: 420,
            }
          )
    },
  },
  {
    no: 70,
    wall: white,
    eaves: 5.45,
    tile: oldTile,
    windows: [sash(0.25, 0.86, 1.45)],
    board: 'enamel:#232424',
    shop: (l, r) => ({
      l: l + 0.1,
      paint: 'enamel:#232424',
      parts: [
        { to: l + 0.32, kind: 'pier' },
        { to: l + 1.24, kind: 'door' },
        { to: l + 1.42, kind: 'pier' },
        { to: r - 0.86, kind: 'glass', sill: 0.62, lights: 3 },
        { to: r - 0.64, kind: 'pier' },
      ],
    }),
    more(k) {
      hung(k, fronts[7].windows[0], 3, 2)
      dormer(k, [0.3, 6, -0.4], 0.92, 0.98, 1.3, { rows: 3 })
    },
  },
]

function paintFront(k: Kit, f: Face, h: Front) {
  const { w, base, grade } = f,
    shop = { foot: grade(0), head: 2.5, ...h.shop(-w / 2, w / 2) }
  pierced(k, box(w, base, h.eaves), [...h.windows, frontHole(shop, base)], h.wall)
  shopfront(k, shop)
  const r = shop.parts[shop.parts.length - 1].to
  fascia(k, shop.l - 0.04, r + 0.04, 2.5, 3, h.board, 0.14)
  // Black paint along the foot of the bare ends of the wall.
  for (const [a, b] of [
    [-w / 2, shop.l],
    [r, w / 2],
  ])
    if (b - a > 0.05) k.box((a + b) / 2, (base + 0.3) / 2, 0.01, b - a, 0.3 - base, 0.024, black)
  gutter(k, w, h.eaves + 0.05)
  h.more?.(k, f)
}

/** Brown casements in the brickwork of the newer wings. */
function casements(k: Kit, holes: Hole[], lights = 2) {
  for (const { x, sill, w, h } of holes) {
    for (let i = 0; i < lights; i++)
      leaf(k, x + ((i + 0.5) / lights - 0.5) * w, sill + h / 2, -0.08, w / lights, h, 1, 1, bronze, 0.055)
    k.box(x, sill - 0.04, 0.01, w + 0.1, 0.07, 0.12, bronze)
  }
}
const sashes = (k: Kit, holes: Hole[]) => holes.forEach((o) => hung(k, o, 2, 2))
/** Tile edge along the slopes of a gable. */
function verge(k: Kit, ring: Vec2[], tint = '#6d6152') {
  const top = ring.slice(2)
  for (let i = 1; i < top.length; i++) {
    const [[a, b], [c, d]] = [top[i - 1], top[i]]
    strip(k, [a, b + 0.02, 0.02], [c, d + 0.02, 0.02], 0.08, 0.12, tint)
  }
}
/** Shallow white bay with sashes, on brackets over the footpath. */
function oriel(k: Kit, x: number, sill: number, w: number, h: number) {
  const z = 0.42,
    y = sill + h / 2
  k.box(x, sill - 0.22, z / 2, w, 0.44, z, joinery)
  k.box(x, sill + 0.02, z / 2 + 0.03, w + 0.08, 0.06, z + 0.06, joinery)
  k.box(x, sill + h + 0.08, z / 2, w, 0.16, z, joinery)
  k.box(x, sill + h + 0.2, z / 2 + 0.04, w + 0.12, 0.08, z + 0.1, lead)
  const n = Math.round(w / 0.62)
  for (let i = 0; i < n; i++) leaf(k, x + ((i + 0.5) / n - 0.5) * w, y, z - 0.03, w / n, h, 2, 4, joinery, 0.05)
  for (const s of sides) {
    k.at(x + (s * w) / 2, 0, z / 2, (s * Math.PI) / 2, () =>
      leaf(k, 0, y, -0.03, z - 0.06, h, 1, 4, joinery, 0.05)
    )
    k.box(x + s * (w / 2 - 0.2), sill - 0.56, 0.16, 0.1, 0.26, 0.3, joinery, 0.5)
  }
}

/** The end of No. 70 on Milton's Walk, brick with a coped edge. */
function end(k: Kit, { w, base, grade }: Face, ring: Vec2[]) {
  // Street on the left.
  const holes: Hole[] = [
    { x: 0.6, sill: 3.5, w: 0.62, h: 1.05 },
    { x: 0.2, sill: 5.9, w: 0.62, h: 0.8 },
  ]
  pierced(k, ring, holes, yellow)
  for (const o of holes) leaf(k, o.x, o.sill + o.h / 2, -0.07, o.w, o.h, 1, 2, joinery, 0.05)
  const top = ring.slice(2)
  for (let i = 1; i < top.length; i++) {
    const [[a, b], [c, d]] = [top[i - 1], top[i]]
    strip(k, [a, b + 0.08, -0.1], [c, d + 0.08, -0.1], 0.24, 0.24, yellow)
  }
  // White paint turns the corner from the front.
  k.box(-w / 2 + 0.11, (base + 5.3) / 2, 0.004, 0.22, 5.3 - base, 0.012, white)
  // Pale flue up the steep slope.
  strip(k, [-w / 2 + 0.25, 5.1, 0.07], [-w / 2 + 1.55, 7.15, 0.07], 0.1, 0.1, '#d8d6ce')
  k.box(1.3, grade(1.3) + 1.05, 0.01, 0.95, 2.1, 0.04, '#8d918f')
}

function backs(k: Kit, site: Parameters<NonNullable<BuildingDetail['mass']>>[1]) {
  const wing = (s0: number, s1: number, d: number, back?: number): Quad => [
    at(s1, d),
    back ? at(s1, back) : out(s1),
    back ? at(s0, back) : out(s0),
    at(s0, d),
  ]
  // No. 84: a yellow gable with a mansard roof.
  house(k, site, {
    quad: wing(0, 4.9, 3.15),
    section: [
      [0, 5.9],
      [0.75, 7.05],
      [2.5, 7.9],
      [4.15, 7.1],
      [4.9, 6.1],
    ],
    roof: [oldTile],
    wall: yellow,
    over: 0,
    right({ w, base, grade }, ring) {
      const holes: Hole[] = [
        { x: -0.35, sill: 5.95, w: 0.82, h: 1.12 },
        { x: -0.5, sill: 3.35, w: 0.95, h: 1.25 },
        { x: 1.55, sill: 3.35, w: 0.72, h: 1.25 },
        { x: -1.2, sill: 0.95, w: 0.95, h: 1.2 },
        { x: 1.5, sill: base + 0.01, w: 0.9, h: grade(1.5) + 2.1 - base },
      ]
      pierced(k, ring, holes, yellow)
      sashes(k, holes.slice(0, 4))
      door(k, 1.5, grade(1.5), 0.9, grade(1.5) + 2.1, black)
      verge(k, ring)
      pipe(k, w / 2 - 0.1, 0.1, 6)
    },
  })
  // White rooms with flat roofs behind Nos 82 and 80, each with an oriel over the path.
  for (const [s0, s1, high, oriels] of [
    [4.9, 13.1, 5.05, [0.6]],
    [13.1, 20.9, 5.25, [-2.35, 1.1]],
  ] as [number, number, number, number[]][]) {
    house(k, site, {
      quad: [out(s1), out(s0), at(s0, deep), at(s1, deep)],
      section: [
        [0, high],
        [6, high + 0.12],
      ],
      roof: [felt],
      wall: white,
      over: 0,
      left: true,
      right: true,
      back: false,
      front({ w, base, grade }) {
        const doors = [-w / 2 + 0.95, w / 2 - 1.1].map(
            (x): Hole => ({ x, sill: base + 0.01, w: 0.88, h: grade(x) + 2.05 - base })
          ),
          windows: Hole[] = [
            { x: -0.7, sill: 1, w: 1.2, h: 1.1 },
            { x: w / 2 - 0.95, sill: 3.3, w: 0.75, h: 1.2 },
          ]
        pierced(k, box(w, base, high + 0.02), [...doors, ...windows], white)
        sashes(k, windows)
        doors.forEach((o, i) => door(k, o.x, grade(o.x), o.w, grade(o.x) + 2.05, i ? '#3b4a52' : joinery))
        for (const x of oriels) oriel(k, x, 3.2, 1.7, 1.25)
        k.box(0, high + 0.06, -0.08, w, 0.1, 0.3, 'portland:#c9c4b6')
        pipe(k, 0.3 + w * 0.22, 0.1, high - 0.05)
      },
    })
  }
  // Stair with a small gable between the two.
  house(k, site, {
    quad: wing(13.2, 16, 3.15, 7.6),
    section: [
      [0, 6.2],
      [1.4, 7.25],
      [2.8, 6.2],
    ],
    roof: [slate],
    wall: white,
    over: 0,
    front: ({ w, base }) => plate(k, box(w, base, 6.2), [], white),
    right(_, ring) {
      pierced(k, ring, [{ x: 0, sill: 5.6, w: 0.7, h: 0.75 }], white)
      leaf(k, 0, 5.975, -0.07, 0.7, 0.75, 2, 2)
      verge(k, ring)
    },
  })
  // Pinkish wing behind Nos 78 and 76: red mansard, brick parapet and a white oriel.
  house(k, site, {
    quad: wing(20.9, 26.4, 3.15),
    section: [
      [0, 5.15],
      [0.85, 7.1],
      [2.7, 7.85],
      [4.6, 7.1],
      [5.5, 5.2],
    ],
    roof: [wingTile, brownTile, brownTile, wingTile],
    wall: pink,
    over: 0,
    front({ w, base }) {
      const x = w / 2 - 3.1,
        holes: Hole[] = [
          { x: w / 2 - 1.15, sill: 3.2, w: 0.6, h: 1.35 },
          { x: w / 2 - 1.15, sill: 0.9, w: 0.7, h: 1.4 },
        ]
      pierced(k, box(w, base, 5.15), holes, pink)
      sashes(k, holes)
      // The brick runs up past the tiles and slopes down to the last bay.
      const wall: Vec2[] = [
        [-w / 2, 5.15],
        [x + 0.95, 5.15],
        [x + 0.12, 7.6],
        [-w / 2, 7.6],
      ]
      plate(k, wall, [], pink)
      k.at(0, 0, -0.24, Math.PI, () => plate(k, wall.map(([u, y]): Vec2 => [-u, y]).reverse(), [], pink))
      k.box((x + 0.12 - w / 2) / 2, 7.64, -0.12, x + 0.16 + w / 2, 0.08, 0.32, '#b9ad98')
      strip(k, [x + 0.1, 7.64, -0.12], [x + 0.97, 5.13, -0.12], 0.08, 0.32, '#b9ad98')
      gutter(k, 0.01, 5.2)
      k.box(w / 2 - 1.05, 5.16, 0.1, 2.1, 0.1, 0.14, iron)
      pipe(k, w / 2 - 2.05, 0.1, 5.1)
    },
    back: ({ w, base }) => plate(k, box(w, base, 5.2), [], pink),
    right({ base, grade }, ring) {
      const holes: Hole[] = [
        { x: 0.15, sill: 5.75, w: 0.8, h: 1.2 },
        { x: -1.35, sill: base + 0.01, w: 0.9, h: grade(-1.35) + 2.15 - base },
        { x: 0.75, sill: base + 0.01, w: 0.9, h: grade(0.75) + 2.15 - base },
      ]
      pierced(k, ring, holes, pink)
      sashes(k, holes.slice(0, 1))
      for (const { x, w } of holes.slice(1))
        door(k, x, grade(x), w, grade(x) + 2.15, joinery, { glazed: x < 0 })
      oriel(k, -0.1, 3.35, 1.95, 1.3)
      verge(k, ring)
    },
  })
  // Lean-to store in the yard of No. 74, with slates down to a white board.
  house(k, site, {
    quad: [out(32.1), out(29.3), at(29.3, 7.7), at(32.1, 7.7)],
    section: [
      [0, 2.35],
      [4.4, 3.95],
    ],
    roof: [slate],
    wall: gault,
    over: 0.12,
    right: true,
    front({ w, base }) {
      plate(k, box(w, base, 2.35), [], gault)
      k.box(0, 2.3, 0.05, w, 0.16, 0.06, joinery)
      k.box(0, 2.36, 0.13, w + 0.04, 0.1, 0.12, iron)
    },
    back: true,
  })
  // The yard behind an iron gate.
  elevation(k, site, out(29.3), out(26.4), (w, base, grade) => {
    const y = grade(0)
    k.box(w / 2 - 0.28, (base + 1.25) / 2, -0.15, 0.56, 1.25 - base, 0.3, 'portland:#bcb7aa')
    k.box(w / 2 - 0.28, 1.3, -0.15, 0.64, 0.1, 0.38, 'portland:#bcb7aa')
    for (const at of [0.14, 1.75]) k.box(-0.28, y + at, -0.1, w - 0.56, 0.05, 0.04, iron)
    const n = Math.round((w - 0.6) / 0.12)
    for (let i = 0; i <= n; i++)
      k.box(-w / 2 + ((w - 0.6) * i) / n + 0.02, y + 1, -0.1, i % 9 ? 0.02 : 0.06, i % 9 ? 1.75 : 2, 0.03, iron)
  })
  // Twin gables in yellow brick behind Nos 74 to 70. The second stands back behind a walled yard.
  const gable = (s0: number, s1: number, back?: number): void =>
    house(k, site, {
      quad: wing(s0, s1, 3.15, back),
      section: [
        [0, 6],
        [(s1 - s0) / 2, 8.1],
        [s1 - s0, 6],
      ],
      roof: ['plain:#5d4f44'],
      wall: yellow,
      over: 0,
      back: ({ w, base }) => {
        plate(k, box(w, base, 6), [], yellow)
        if (!back) casements(k, [{ x: -w / 2 + 6, sill: 3.4, w: 0.9, h: 1.1 }])
      },
      right({ w, base, grade }, ring) {
        const upper: Hole[] = [
            { x: 0.05, sill: 5.85, w: 0.86, h: 1.02 },
            { x: -1.15, sill: 3.45, w: back ? 0.94 : 0.6, h: 1.1 },
            { x: 0.95, sill: 3.4, w: 0.94, h: 1.05 },
          ],
          x = 0.75,
          entry: Hole = { x, sill: base + 0.01, w: 0.86, h: grade(x) + 2.1 - base }
        pierced(k, ring, [...upper, entry], yellow)
        casements(k, upper)
        door(k, x, grade(x), 0.86, grade(x) + 2.1, doorBlue, { frame: joinery })
        verge(k, ring)
        pipe(k, w / 2 - 0.08, 0.1, 5.95, iron)
      },
    })
  gable(32.1, 36.9)
  gable(36.9, 41.1, 10.6)
  // Two floors with a railed terrace on top fill the corner of Milton's Walk.
  house(k, site, {
    quad: wing(41.1, first + second, deep, 10.6),
    section: [
      [0, 5.75],
      [1.3, 5.75],
    ],
    roof: [felt],
    wall: yellow,
    over: 0,
    right: true,
    back: false,
    front({ w, base }) {
      const holes: Hole[] = [
        { x: -0.6, sill: 3.4, w: 0.7, h: 1.05 },
        { x: 0.9, sill: 1, w: 0.7, h: 1.05 },
      ]
      pierced(k, box(w, base, 5.75), holes, yellow)
      casements(k, holes, 1)
    },
  })
  const rails: [Vec2, Vec2][] = [
    [at(first + second, deep), at(first + second, 10.6)],
    [at(first + second, 10.6), at(41.1, 10.6)],
  ]
  for (const [a, b] of rails)
    elevation(k, site, a, b, (w) => {
      k.box(0, 5.79, -0.1, w, 0.08, 0.24, 'portland:#b5ac99')
      for (const y of [5.95, 6.7]) k.box(0, y, -0.08, w, 0.035, 0.035, iron)
      const n = Math.round(w / 0.13)
      for (let i = 0; i <= n; i++) k.box(-w / 2 + (w * i) / n, 6.3, -0.08, 0.018, 0.8, 0.018, iron)
    })
  // Walled yard of No. 70A with its two blue doors.
  const corner = rear[2],
    turn = rear[3],
    top = 2.25
  for (const [a, b, doors] of [
    [turn, corner, [-0.95, 2.35]],
    [at(first + second, 10.6), turn, []],
  ] as [Vec2, Vec2, number[]][])
    elevation(k, site, a, b, (w, base, grade) => {
      const holes = doors.map((x): Hole => ({ x, sill: base + 0.01, w: 0.86, h: grade(x) + 1.98 - base }))
      pierced(k, box(w, base, top), holes, yellow, 0.1)
      for (const { x, w: wide, h, sill } of holes) {
        k.box(x, sill + h / 2, -0.1, wide, h, 0.05, doorBlue)
        for (let i = 1; i < 6; i++)
          k.box(x + (i / 6 - 0.5) * wide, sill + h / 2, -0.076, 0.012, h, 0.01, '#223c75')
        k.box(x + 0.32, sill + 1.05, -0.06, 0.05, 0.12, 0.04, iron)
      }
      // Inner face and brick-on-edge coping.
      k.at(0, 0, -0.22, Math.PI, () => plate(k, box(w, base, top), [], yellow))
      k.box(0, top + 0.05, -0.11, w + 0.04, 0.11, 0.27, 'stock:#c9c0a8')
    })
  if (k.scope === 'district')
    terrain(k, () => {
      const inner = [turn, corner, at(36.9, 10.6), at(first + second, 10.6)],
        yard = [out(29.3), out(26.4), at(26.4, deep), at(29.3, deep)],
        gap = [at(29.3, 7.7), at(29.3, deep), at(32.1, deep), at(32.1, 7.7)]
      for (const ring of [inner, yard, gap]) k.convexGround(ring, -0.036, 'flags:#b7b0a2')
    })
}

export default {
  id: 'w1037990953',
  name: '70 to 84 King Street',
  aliases: [
    'Cambridge Strings',
    '70 King Street',
    '72 King Street',
    '74 King Street',
    '76 King Street',
    '78 King Street',
    '80 King Street',
    '82 King Street',
    '84 King Street',
  ],
  view: [502.5, -373.4, 500.2, -366.6, 4],
  wall: white,
  roof: oldTile.replace('plain', 'slate'),
  mass(k, site) {
    fronts.forEach((h, i) => {
      const [s0, s1] = [ends[i], ends[i + 1]]
      house(k, site, {
        quad: [at(s0, 0), at(s1, 0), at(s1, deep), at(s0, deep)],
        section: roofLine(h.eaves, h.no < 73 ? 8.05 : 7.9),
        roof: [h.tile, h.tile, oldTile],
        wall: h.wall,
        front: (f) => paintFront(k, f, h),
        left: true,
        right: h.no === 70 ? (f, ring) => end(k, f, ring) : true,
        back({ w, base }) {
          const wall = h.wall === white ? white : gault,
            holes: Hole[] = h.no === 74 || h.no === 76 ? [{ x: 0, sill: 3.3, w: 0.85, h: 1.3 }] : []
          pierced(k, box(w, base, 5.3), holes, wall)
          sashes(k, holes)
        },
      })
      // Stacks stand over every other party wall.
      if (i % 2 === 0)
        elevation(k, site, at(s0, 0), at(s1, 0), (w) =>
          stack(
            k,
            w / 2,
            -2.95,
            7,
            9.35,
            1.25,
            0.95,
            i === 4 ? 4 : 5,
            i === 6 ? 'stock:#e0d2b4' : 'stock:#b9b0a0'
          )
        )
    })
    backs(k, site)
    return true
  },
} satisfies BuildingDetail
