import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, sheet, type Point } from '../regional/homeFinish'
import {
  eavesBoard,
  onFront,
  opening,
  pipe,
  ridge,
  slope,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { door, sill } from '../regional/stMatthewsBlocks'
import { forecourt, gable, iron, panes } from '../regional/norfolkCorners'
import { flats } from '../regional/norfolkCornersPlan'
import type { BuildingDetail } from './types'

// Beaconsfield House, council flats at the corner of Milford Street and Gwydir Street.
// Two storeys of buff brick over red courses, narrow windows on Gwydir Street, open
// balconies set into the south front and rooms in a deep roof, hipped to the west.
// Seen behind scaffolding on https://www.geograph.org.uk/photo/5309890 (13 March 2017), when
// the roof was laid anew. Walls, hip and the two cross gables follow the 2019 height
// survey, which puts the building 1.9 m nearer Milford Street than the map. The
// number and size of windows, the doors, the slates and the north side are estimates.
const buff = coat('gault:#c3a36c'),
  rusty = coat('brick:#a7613f'),
  slate = coat('slate:#5b5e63'),
  frame = '#e6e6e1',
  dark = '#2f3134'
const bands: Bands = [
  [0.62, rusty],
  [99, buff],
]
const eaves = 5,
  top = 9.5,
  F = flats.front,
  R = flats.back,
  W = 20.25,
  mid = (F + R) / 2,
  half = (F - R) / 2,
  rise = (top - eaves) / half,
  hip = 5.6
/** Cross gables on the south front: middle, half width and height. */
const gables = [
  { x: 4.05, half: 1.85, top: 8.1 },
  { x: 16.15, half: 1.75, top: 8.1 },
]
const [A, B, C, D] = flats.ring

function pane(k: Kit, o: Opening, cols = 2) {
  panes(k, o, cols, 1, frame, 'glass:#46525a')
  if (o.top - o.low > 1.1)
    k.box(o.x, o.low + (o.top - o.low) * 0.3, 0.025 - o.deep, o.w - 0.1, 0.05, 0.05, frame)
  sill(k, o, '#9a7a58', 0.05, 0.07, 0.03)
  k.box(o.x, o.top + 0.11, 0.004, o.w + 0.1, 0.22, 0.012, '#a9814f')
}
function south(k: Kit, s: Site) {
  const deep = 1.15
  const loggias = gables.flatMap(({ x }) => [
    opening(x, 2.5, s.grade(x, F + 0.3) + 0.08, 2.32, deep),
    opening(x, 2.5, 2.72, 4.78, deep),
  ])
  const windows = [7.4, 12.8].flatMap((x) => [opening(x, 1.5, 1, 2.25), opening(x, 1.5, 3.4, 4.65)])
  const entry = opening(10.1, 1.5, s.grade(10.1, F + 0.4) + 0.06, 2.3, 0.6),
    stair = opening(10.1, 1.1, 3.1, 4.7)
  const attic = gables.map(({ x }) => opening(x, 1.3, 5.55, 6.75))
  // The wall runs up into both cross gables.
  const line: Vec2[] = [
    [0, eaves],
    ...gables.flatMap((g): Vec2[] => [
      [g.x - g.half, eaves],
      [g.x, g.top],
      [g.x + g.half, eaves],
    ]),
    [W, eaves],
  ]
  const ground = [...loggias, ...windows, entry, stair]
  wall(k, s, A, B, { tops: eaves, bands, ops: ground }, () => {
    for (const o of windows) pane(k, o, 3)
    pane(k, stair)
    for (const o of loggias) {
      // Glazed door and window at the back of each open balcony.
      const z = -deep
      k.box(o.x, (o.low + o.top) / 2, z + 0.02, o.w, o.top - o.low, 0.04, frame)
      for (const [l, r, y] of [
        [o.x - 1.12, o.x - 0.3, o.low + 0.12],
        [o.x - 0.2, o.x + 0.42, o.low + 0.8],
        [o.x + 0.5, o.x + 1.12, o.low + 0.8],
      ])
        sheet(k, l, r, y, o.top - 0.16, z + 0.044, 'glass:#39454d')
      if (o.low < 2) continue
      k.box(o.x, o.low - 0.16, 0.02, o.w + 0.1, 0.3, 0.06, '#8b8d8e')
      for (let x = -1.2; x <= 1.21; x += 0.12) k.box(o.x + x, o.low + 0.52, -0.06, 0.018, 0.98, 0.018, dark)
      k.box(o.x, o.low + 1.02, -0.06, o.w, 0.05, 0.05, dark)
      k.box(o.x, o.low + 0.08, -0.06, o.w, 0.035, 0.035, dark)
    }
    door(k, { ...entry, x: entry.x - 0.25, w: 0.98 }, { paint: '#3c5a72', frame, kind: 'glazed', step: false })
    k.box(entry.x + 0.49, (entry.low + entry.top) / 2, -0.58, 0.5, entry.top - entry.low, 0.05, frame)
    sheet(k, entry.x + 0.3, entry.x + 0.68, entry.low + 0.9, entry.top - 0.12, -0.552, 'glass:#46525a')
    k.box(entry.x, 2.46, 0.32, 2.2, 0.12, 0.7, '#6b6e70')
    for (const x of [0.12, 7.0 - 0.6, W - 0.12]) pipe(k, x, s.foot(A, B) + 0.05, eaves - 0.15, 0.07, iron)
  })
  gables.forEach((g, i) => {
    const own = attic[i]
    wall(
      k,
      s,
      [g.x - g.half, F],
      [g.x + g.half, F],
      {
        base: eaves,
        tops: gable(2 * g.half, eaves, g.top),
        bands,
        ops: [{ ...own, x: g.half }],
        phase: g.x - g.half,
      },
      (w) => {
        pane(k, { ...own, x: g.half }, 2)
        verge(k, gable(w, eaves, g.top), 0.16, '#d9d8d2', 0.17, 0.05)
      }
    )
  })
  return line
}
function others(k: Kit, s: Site) {
  const long = F - R
  // Gwydir Street, from its north end.
  const slits = [1.9, 3.7, 7.6, 9.4].flatMap((x) => [opening(x, 0.62, 0.85, 2.3), opening(x, 0.62, 3.2, 4.65)])
  wall(k, s, D, A, { tops: eaves, bands, ops: slits }, (w) => {
    slits.forEach((o) => pane(k, o, 1))
    pipe(k, w - 0.1, s.foot(D, A) + 0.05, eaves - 0.15, 0.07, iron)
  })
  const end = [3.4, 7.9].flatMap((x) => [opening(x, 0.9, 1, 2.2), opening(x, 0.9, 3.4, 4.6)])
  wall(k, s, B, C, { tops: gable(long, eaves, top), bands, ops: end }, () => {
    end.forEach((o) => pane(k, o, 1))
    verge(k, gable(long, eaves, top), 0.08, '#d9d8d2', 0.17, 0.05)
  })
  const north = [1.9, 5, 8, 12.3, 15.3, 18.3].flatMap((x) => [
    opening(x, 1.3, 1.1, 2.25),
    opening(x, 1.3, 3.5, 4.65),
  ])
  const way = opening(10.15, 1, s.grade(10.1, R - 0.4) + 0.06, 2.2, 0.16)
  wall(k, s, C, D, { tops: eaves, bands, ops: [...north, way] }, () => {
    north.forEach((o) => pane(k, o))
    door(k, way, { paint: '#3c5a72', frame, kind: 'glazed' })
    k.box(way.x, 2.42, 0.3, 1.7, 0.1, 0.6, '#6b6e70')
  })
}
function roof(k: Kit, s: Site) {
  const o = 0.3,
    y = (z: number) => top - Math.abs(z - mid) * rise,
    lip = y(F + o)
  const J: Point = [hip, top, mid],
    E: Point = [W + 0.12, top, mid]
  const slack = (o * rise * hip) / (top - eaves)
  slope(k, s, [[-slack, lip, F + o], [W + 0.12, lip, F + o], E, J], slate, eaves)
  slope(k, s, [[W + 0.12, lip, R - o], [-slack, lip, R - o], J, E], slate, eaves)
  slope(k, s, [[-slack, lip, R - o], [-slack, lip, F + o], J], slate, eaves)
  for (const g of gables) {
    // Each valley runs back to the point where the main slope is as high as the gable.
    const deep = F - (g.top - eaves) / rise - 0.02,
      out = F + 0.18
    const fall = (g.top - eaves) / g.half,
      w = g.half + 0.16
    for (const d of [-1, 1])
      slope(
        k,
        s,
        [
          [g.x, g.top + 0.03, out],
          [g.x + d * w, g.top + 0.03 - w * fall, out],
          [g.x + d * w, g.top + 0.03 - w * fall, F - 0.02],
          [g.x, g.top + 0.03, deep],
        ],
        slate,
        eaves
      )
    ridge(k, [g.x, g.top + 0.03, out], [g.x, g.top + 0.03, deep], '#4a4c50', 0.07)
  }
  ridge(k, J, E, '#4a4c50', 0.09)
  for (const z of [F + o, R - o]) ridge(k, J, [-slack, lip, z], '#4a4c50', 0.08)
  const trim = { trim: '#d9d8d2', gutter: iron, out: o, drop: o * rise }
  const stops = [0, ...gables.flatMap((g) => [g.x - g.half - 0.1, g.x + g.half + 0.1]), W]
  for (let i = 0; i < stops.length; i += 2)
    eavesBoard(k, [stops[i], F], [stops[i + 1], F], eaves, { ...trim, ends: [i ? 0 : 0.3, 0] })
  eavesBoard(k, C, D, eaves, { ...trim, ends: [0, 0.3] })
  eavesBoard(k, D, A, eaves, { ...trim, ends: [0.3, 0.3] })
  k.box(13, top + 0.12, mid - 0.5, 0.4, 0.5, 0.4, dim('#8b8d8e', 0.8))
}

const model: BuildingDetail = {
  id: 'w48472492',
  name: 'Beaconsfield House',
  aliases: ['1 to 12 Milford Street'],
  view: [1479.4, 10.8, 1485.6, 3.6, 3.6],
  mass(k, building) {
    onFront(k, building, 0, (s) => {
      south(k, s)
      others(k, s)
      roof(k, s)
      forecourt(k, [
        [0, 1.9],
        [0, 2.5],
        [W, 2.5],
        [W, 1.9],
      ])
    })
    return true
  },
}
export default model
