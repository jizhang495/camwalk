import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, sheet } from '../regional/homeFinish'
import {
  door,
  flags,
  lights,
  lintel,
  onEdge,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  sash,
  sill,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// 103 Gwydir Street, once the Brewers Arms. White painted brick, a cart
// entrance with timber doors at the left, and brown concrete tiles in one plane
// with No. 97.
// Seen on: https://theedkins.co.uk/jo/gwydir/house103.htm (undated, the newest
// view, used to scale the openings) and https://www.geograph.org.uk/photo/854154
// (22 June 2008, pinkish cream, with the entrance open). The low rear wing
// follows the 2019 survey. Its doors and windows are not on a photograph.
const paint = coat('painted:#e9e8e3'),
  black = coat('painted:#34363a'),
  brick = coat('gault:#a08f69'),
  tiles = coat('concrete:#5a4f47'),
  slates = coat('slate:#6a6867')
const white = '#edebe5',
  gutter = '#1f2124'
// The row stands on slightly lower ground, so the eaves come down with it.
const eaves = 5.34,
  top = 7.54,
  run = 3.5,
  depth = 7.1
const plain: Bands = [[99, brick]]

function front(k: Kit, s: Site, w: number) {
  const uppers = [opening(1.84, 0.76, 3.46, 4.92, 0.12, white), opening(6.42, 0.86, 3.5, 4.96, 0.12, white)]
  const light = opening(6.44, 1.16, 0.82, 2.42, 0.13, white)
  const cart = opening(1.6, 2.88, s.grade(1.6, 0.3) + 0.02, 2.6, 0.1)
  const entry = opening(4.12, 0.84, s.grade(4.12, 0.3) + 0.05, 2.38, 0.14, white)
  wall(k, s, [0, 0], [w, 0], {
    tops: eaves,
    bands: [
      [0.36, black],
      [99, paint],
    ],
    ops: [...uppers, light, cart, entry],
  })
  uppers.forEach((o, i) => {
    sash(k, o, { frame: white, lights: i ? 2 : 1, rows: i ? 1 : 2, blind: i ? 0.5 : 0 })
    lintel(k, o, white, 0.2, 0.06, 0.08)
    sill(k, o, white, 0.07, 0.08, 0.08)
  })
  sash(k, light, { frame: white, lights: 2, glass: 'glass:#8c8d86' })
  lintel(k, light, white, 0.24, 0.06, 0.12)
  // The sill is bare wood.
  k.box(light.x, light.low - 0.05, 0.02, light.w + 0.24, 0.1, 0.2, '#a58f74')
  k.box(light.x, light.low - 0.13, 0.03, light.w + 0.18, 0.08, 0.1, '#8d7961')
  // Boarded front door with two small square panes.
  door(k, entry, { paint: '#e7e6e1', frame: '#dcdad3', kind: 'boards' })
  for (const t of [-1, 1])
    sheet(k, entry.x + t * 0.14 - 0.06, entry.x + t * 0.14 + 0.06, 1.92, 2.04, -0.094, '#2a2b2d')
  sheet(k, entry.x - 0.34, entry.x + 0.34, 1.28, 1.31, -0.094, '#a9a8a2')
  lintel(k, entry, white, 0.22, 0.04, 0.1)
  // Narrow upright battens over the two leaves of the entrance.
  const [z, low, high] = [-cart.deep, cart.low, cart.top - cart.low]
  k.box(cart.x, low + high / 2, z + 0.01, cart.w, high, 0.03, '#2b211a')
  const n = 34
  for (let i = 0; i < n; i++)
    k.box(
      cart.x + ((i + 0.5) / n - 0.5) * cart.w,
      low + high / 2 + 0.02,
      z + 0.045,
      0.054,
      high - 0.06,
      0.035,
      ['#7d5a40', '#6f4f38', '#886547', '#775640'][(i * 7) % 4]
    )
  k.box(cart.x + 0.18, 1.35, z + 0.075, 0.09, 0.16, 0.03, '#b9b7b0')
  k.box(1.68, 2.77, 0.02, 3.36, 0.33, 0.12, '#55555a')
  // Cable, pipe and the box of the alarm.
  k.box(5.3, 3.12, 0.018, 5.9, 0.03, 0.03, '#d6d5cf')
  pipe(k, w - 0.14, 0.08, eaves - 0.2, 0.08, '#24262a')
  k.box(w - 0.02, 2.95, 0.08, 0.2, 0.36, 0.14, '#24262a')
}

function back(k: Kit, s: Site, w: number) {
  const [yard, corner, , , far, inner, wingA, wingB] = s.ring
  pitch(k, s, [0, 0], [w, 0], { eaves, run, rise: top - eaves, out: 0.2, paint: tiles, trim: gutter, gutter })
  pitch(k, s, [w, -depth], [0, -depth], {
    eaves: 5.3,
    run: depth - run,
    rise: top - 5.3,
    out: 0.2,
    paint: tiles,
    trim: '#d6d3c9',
    gutter,
  })
  ridge(k, [0, top, -run], [w, top, -run], '#4c433d', 0.1)
  const gable: Vec2[] = [
    [0, eaves],
    [run, top],
    [depth, 5.3],
  ]
  wall(k, s, [w, 0], [w, -depth], { base: 2.2, tops: gable, bands: plain })
  wall(k, s, [0, -depth], [0, 0], {
    base: 2.2,
    tops: gable.map(([x, y]): Vec2 => [depth - x, y]).reverse(),
    bands: plain,
  })
  // The wing runs from the house to the end of the outline, so the wall stays
  // free on both sides of it.
  const [l, r, end] = [wingB[0], wingA[0], wingA[1]]
  const uppers = [opening(1.9, 0.9, 3.6, 5), opening(6.6, 0.9, 3.6, 5)],
    way = opening(w - 1.45, 2.3, s.grade(1.4, -depth - 0.3), 2.5, 0.1),
    pane = opening(0.62, 0.7, 0.95, 2.1)
  wall(k, s, [w, -depth], [0, -depth], { tops: 5.3, bands: plain, ops: [...uppers, way, pane] }, () => {
    for (const o of uppers) {
      sash(k, o, { frame: white })
      sill(k, o, '#d9d5ca')
    }
    sash(k, pane, { frame: white, lights: 1 })
    k.box(way.x, (way.low + way.top) / 2, -0.06, way.w, way.top - way.low, 0.05, '#4a3a2e')
    for (let i = 1; i < 14; i++)
      sheet(k, way.x - 1.15 + i * 0.164, way.x - 1.14 + i * 0.164, way.low, way.top, -0.033, '#33271f')
  })
  const [low, high] = [2.55, 3.55]
  const deep = -end - depth,
    mid = (l + r) / 2
  const sides = [
    [
      [r, -depth],
      [r, end],
    ],
    [
      [l, end],
      [l, -depth],
    ],
  ] as [Vec2, Vec2][]
  sides.forEach(([p, q], i) => {
    const ops = i ? [opening(2, 1.3, 1, 2.15), opening(7.2, 1.3, 1, 2.15)] : [opening(5, 1, 1, 2.15)]
    const way = opening(4.7, 0.86, 0.04, 2.1)
    wall(k, s, p, q, { tops: low, bands: plain, ops: i ? [...ops, way] : ops }, () => {
      for (const o of ops) {
        lights(k, o, { frame: white, parts: 2 })
        sill(k, o, '#d9d5ca')
      }
      if (i) door(k, way, { paint: '#5a6a66', frame: white, kind: 'glazed' })
    })
    pitch(k, s, p, q, {
      eaves: low,
      run: mid - l,
      rise: high - low,
      out: 0.14,
      ends: i ? [0.08, 0] : [0, 0.08],
      paint: slates,
      trim: '#d6d3c9',
      gutter,
    })
  })
  ridge(k, [mid, high, -depth], [mid, high, end - 0.08])
  wall(
    k,
    s,
    [r, end],
    [l, end],
    {
      tops: [
        [0, low],
        [mid - l, high],
        [r - l, low],
      ],
      bands: plain,
      ops: [opening(mid - l, 1.1, 1, 2.2)],
    },
    () => {
      lights(k, opening(mid - l, 1.1, 1, 2.2), { frame: white, parts: 2 })
      sill(k, opening(mid - l, 1.1, 1, 2.2), '#d9d5ca')
    }
  )
  for (const [x, z] of [
    [mid, end + 2.6],
    [mid, end + 6],
  ]) {
    k.at(x, 0, z, 0, () =>
      k.box(-0.95, 3.18, 0, 0.8, 0.06, 0.9, 'glass:#57646c', 0, 0, Math.atan2(high - low, mid - l))
    )
  }
  // Yard walls on the outline beside the wing.
  for (const [p, q] of [
    [yard, corner],
    [far, inner],
  ])
    wall(k, s, p, q, { tops: 1.8, bands: plain }, (d) => k.box(d / 2, 1.83, -0.1, d, 0.06, 0.28, '#a89f8c'))
  for (const [p, q] of [
    [corner, [0, -depth]],
    [[w, -depth], far],
  ] as [Vec2, Vec2][])
    onEdge(k, p, q, (d) => k.box(d / 2, 0.88, -0.1, d, 1.76, 0.2, brick.tint))
}

const model: BuildingDetail = {
  id: 'w860363266',
  name: '103 Gwydir Street, the former Brewers Arms',
  view: [1489.4, 225.6, 1482.5, 221, 2.9],
  mass(k, building) {
    onFront(k, building, 2, (s) => {
      flags(k, s.width)
      front(k, s, s.width)
      back(k, s, s.width)
    })
    return true
  },
}
export default model
