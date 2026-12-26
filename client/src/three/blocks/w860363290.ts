import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat, shaded } from '../regional/homeFinish'
import {
  door,
  eavesBoard,
  flags,
  lights,
  lintel,
  onEdge,
  onFront,
  opening,
  passage,
  pipe,
  pitch,
  ridge,
  sash,
  sill,
  slope,
  stack,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { passages } from '../regional/gwydirPlan'
import type { BuildingDetail } from './types'

// 45 Gwydir Street, once the Gwydir Arms. One long house under two colours of
// paint: pink over the open passage on the left, very pale grey on the right.
// Seen on: https://theedkins.co.uk/jo/gwydir/house45.htm (undated, the newest
// colours) and https://www.geograph.org.uk/photo/854144 (22 June 2008, when all
// of it was pale blue). The passage leads to a small yard. Openings are scaled from the first. The roof keeps the
// ridge of the row, and the back follows the 2019 survey. Its windows are not
// on a photograph.
const { arms } = passages
const pink = coat('painted:#e5b9b7'),
  pale = coat('painted:#dde1df'),
  black = coat('painted:#2b2c2e'),
  brick = coat('gault:#a08f69'),
  slates = coat('slate:#6a6867')
const white = '#eeece6',
  gutter = '#1f2124'
const eaves = 5.4,
  top = 7.6,
  run = 3.5,
  depth = arms.deep,
  change = 2.45
const plain: Bands = [[99, brick]]

function front(k: Kit, s: Site, w: number) {
  const uppers = [
    opening(1.33, 0.86, 3.72, 5.18, 0.12, white),
    opening(3.6, 0.8, 3.62, 5.14, 0.12, white),
    opening(7.02, 0.76, 3.62, 5.14, 0.12, white),
  ]
  const wide = [opening(3.76, 1.52, 0.86, 2.54, 0.1, white), opening(7.36, 1.46, 0.86, 2.54, 0.1, white)]
  const way = opening(arms.x, 0.9, s.grade(arms.x, 0.3), 2.5, 0.12, white)
  const step = s.grade(5.56, 0.3)
  const entry = opening(5.56, 0.86, step + 0.05, 2.78, 0.14, white)
  const pinks = uppers.slice(0, 1).concat(way)
  const greys = [...uppers.slice(1), ...wide, entry].map((o) => ({ ...o, x: o.x - change }))
  wall(k, s, [0, 0], [change, 0], {
    tops: eaves,
    bands: [
      [0.05, black],
      [99, pink],
    ],
    ops: pinks,
  })
  wall(k, s, [change, 0], [w, 0], {
    tops: eaves,
    phase: change,
    bands: [
      [0.26, black],
      [99, pale],
    ],
    ops: greys,
  })
  for (const o of uppers) {
    sash(k, o, { frame: white, lights: 2, blind: o.x < 2 ? 0.3 : 0 })
    lintel(k, o, white, 0.13, 0.1, 0.03)
    sill(k, o, white, 0.07, 0.08, 0.07)
  }
  for (const o of wide) {
    lights(k, o, { frame: white, parts: 3, transom: 1.82, glass: 'glass:#3a444c' })
    lintel(k, o, white, 0.27, 0.07, 0.1)
    sill(k, o, white, 0.08, 0.09, 0.06)
  }
  // Window boxes with geraniums.
  for (const o of uppers.slice(1)) {
    k.box(o.x + 0.04, o.low + 0.08, 0.03, 0.5, 0.15, 0.14, '#9c5a3c')
    for (let i = 0; i < 6; i++)
      k.ball(
        o.x + 0.04 + (i - 2.5) * 0.08,
        o.low + 0.2 + (i % 2) * 0.05,
        0.03,
        0.07,
        0.07,
        0.07,
        i % 3 ? 'foliage:#5c7440' : '#b8433f'
      )
  }
  door(k, entry, { paint: '#b32a2e', frame: white, over: 0.48, step: '#8f887c' })
  k.box(entry.x, 2.56, -0.06, 0.74, 0.4, 0.05, white)
  lintel(k, entry, white, 0.24, 0.05, 0.1)
  // White posts, a head board and a slab over the passage.
  for (const t of [-1, 1]) k.box(way.x + t * 0.41, 1.26, 0.01, 0.09, 2.52, 0.12, white)
  k.box(way.x, 2.4, 0.01, 0.74, 0.2, 0.1, white)
  k.box(way.x + 0.02, 2.65, 0.015, 1.36, 0.26, 0.07, white)
  passage(
    k,
    s,
    { x: way.x, w: arms.w, low: way.low, top: arms.top, deep: depth },
    shaded(flat('#cfcfc9'), 0.95)
  )
  pipe(k, w - 0.05, 0.08, eaves - 0.2, 0.07, gutter)
  // Aerial brackets on the change of colour.
  k.box(change + 0.25, 5.1, 0.04, 0.05, 0.22, 0.06, '#8c7550')
}

function back(k: Kit, s: Site, w: number) {
  const [a, , , d] = s.ring
  pitch(k, s, [0, 0], [w, 0], { eaves, run, rise: top - eaves, out: 0.2, paint: slates, trim: gutter, gutter })
  // The back room on the right has an almost level roof at the height of the rear eaves.
  const { split } = arms,
    rear = 5.55
  pitch(k, s, [w, -depth], [0, -depth], {
    eaves: rear,
    run: depth - run,
    rise: top - rear,
    out: 0.02,
    paint: slates,
  })
  eavesBoard(k, [split, -depth], [0, -depth], rear, { trim: '#dad6cb', gutter, out: 0.12, drop: 0.05 })
  ridge(k, [0, top, -run], [w, top, -run])
  for (const [p, q, flip] of [
    [[w, 0], [w, -depth], false],
    [[0, -depth], [0, 0], true],
  ] as [Vec2, Vec2, boolean][]) {
    const line: Vec2[] = flip
      ? [
          [0, rear],
          [depth - run, top],
          [depth, eaves],
        ]
      : [
          [0, eaves],
          [run, top],
          [depth, rear],
        ]
    wall(k, s, p, q, { base: 2.2, tops: line, bands: plain })
  }
  const upper = opening(split / 2 + 0.3, 0.86, 3.6, 5.05),
    lower = opening(1.2, 1.1, 0.95, 2.2)
  const way = opening(split - arms.x, arms.w, s.grade(arms.x, -depth - 0.3), arms.top, 0.01)
  wall(k, s, [split, -depth], [0, -depth], { tops: rear, bands: plain, ops: [upper, lower, way] }, () => {
    sash(k, upper, { frame: white })
    sill(k, upper, '#d9d5ca')
    lights(k, lower, { frame: white, parts: 2 })
    sill(k, lower, '#d9d5ca')
  })
  const end = d[1]
  const kitchen = opening(2.3, 0.86, 0.04, 2.1),
    sink = opening(0.95, 1, 1, 2.15)
  wall(
    k,
    s,
    [split, end],
    [split, -depth],
    { tops: 5.4, bands: plain, ops: [kitchen, sink, opening(2, 0.8, 3.6, 4.9)] },
    () => {
      door(k, kitchen, { paint: '#e6e3da', frame: white, kind: 'glazed' })
      lights(k, sink, { frame: white, parts: 2 })
      sash(k, opening(2, 0.8, 3.6, 4.9), { frame: white })
    }
  )
  const last = opening(1.75, 1, 3.55, 4.9)
  wall(k, s, d, [split, end], { tops: 5.25, bands: plain, ops: [last] }, () => {
    sash(k, last, { frame: white })
    sill(k, last, '#d9d5ca')
  })
  wall(k, s, [w, -depth], d, {
    base: 1.8,
    tops: [
      [0, rear],
      [-end - depth, 5.25],
    ],
    bands: plain,
  })
  slope(
    k,
    s,
    [
      [split - 0.1, rear, -depth + 0.05],
      [w, rear, -depth + 0.05],
      [w, 5.25, end - 0.12],
      [split - 0.1, 5.25, end - 0.12],
    ],
    coat('felt:#5b5d60'),
    5.25
  )
  eavesBoard(k, d, [split, end], 5.3, { trim: '#dad6cb', gutter, out: 0.1, drop: 0.08 })
  // Yard walls on the outline.
  const gate = opening(split - 0.75, 0.95, 0.02, 1.8, 0.08)
  wall(k, s, [split, end], a, { tops: 1.8, bands: plain, ops: [gate] }, (l) => {
    k.box((l - 1.3) / 2, 1.83, -0.1, l - 1.3, 0.06, 0.26, '#a89f8c')
    door(k, gate, { paint: '#5f6b60', frame: '#5f6b60', kind: 'boards', step: false })
  })
  onEdge(k, [0, -depth], a, (l) => k.box(l / 2, 0.9, 0.1, l, 1.8, 0.2, brick.tint))
}

const model: BuildingDetail = {
  id: 'w860363290',
  name: '45 Gwydir Street, the former Gwydir Arms',
  view: [1495.2, 79.6, 1489.3, 82.4, 3],
  mass(k, building) {
    onFront(k, building, 1, (s) => {
      flags(k, s.width)
      front(k, s, s.width)
      back(k, s, s.width)
      stack(k, {
        x: 2.6,
        z: -run - 0.15,
        wide: 0.6,
        long: 0.86,
        low: 6.7,
        top: 8.75,
        pots: 2,
        brick,
        clay: '#c3a273',
      })
    })
    return true
  },
}
export default model
