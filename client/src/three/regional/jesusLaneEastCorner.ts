import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { streetPlate } from './emmanuelRoadParts'
import { pots, shaft } from './jesusLaneHouses'
import { bricks, footpath, pavement, rearBrick, stoneBay } from './jesusLaneEast'
import {
  black,
  cantedBay,
  chalk,
  datum,
  dentils,
  flat,
  heightOn,
  lids,
  lintel,
  redDoor,
  roof,
  sash,
  sillStone,
  tar,
  type BayLook,
  type Plane,
} from './jesusLaneEastParts'
import {
  area,
  cornerBay,
  cornerPlan,
  doorStep,
  foldBay,
  foldWall,
  forecourt,
  frontLine,
  lineOf,
  nookWall,
  sideBay,
  sideWall,
  southWest,
  spot,
  type Line,
} from './jesusLaneEastPlan'
import {
  downpipe,
  face,
  gravel,
  gutter,
  hole,
  lay,
  railing,
  ridgeRoll,
  slates,
  wall,
  white,
  type Face,
  type Hole,
} from './radegundParts'
import { slope } from './wesleyCourt'

// 72 Jesus Lane closes the row at Four Lamps. The end of the terrace has a
// splayed corner and a small brick bay. The red door stands in the angle
// behind it, in a range that comes forward to King Street, and a blank window
// and a tall chimney look down King Street.
// https://cambridge2000.com/cambridge2000/html/0007/P7301970.html (2000, from the roundabout)
// https://www.geograph.org.uk/photo/3828240 (26 October 2013, the front)
// https://www.geograph.org.uk/photo/3815320 (26 October 2013, chimney and back from King Street)
// https://www.geograph.org.uk/photo/4161849 (21 June 2014, blank window and street plate)
// https://www.geograph.org.uk/photo/5945314 (28 May 2018, the same with the wall beyond it)
// Heights of the roofs come from the Environment Agency surface of 2022. The
// east side of the range on King Street is seen in part only. Its hipped roof
// and the light in its second bay are an estimate.
const tint = bricks[0]
/** The same brick on the sides that stand in the sun. */
const sunny = 'stock:#c0c4b8'
const p = cornerPlan
const wallBetween = (a: Vec2, b: Vec2): Line => lineOf(spot(...a), spot(...b))

const brickBay: BayLook = {
  half: sideBay.half,
  front: sideBay.front,
  out: sideBay.out,
  sill: 2.02,
  head: 3.92,
  top: 4.3,
  eave: 4.4,
  peak: 4.92,
  stone: tint,
  base: tint,
  plinth: 1.88,
  light: 0.84,
  single: true,
  tar: 1.02,
  lintels: chalk,
}
const west = 2.68,
  ridgeAt = 1.35
/** Roofs that rise over the back of the main range, in distances along the front and out of it. */
const backRange: Plane[] = [
  { from: [west, -4], to: [west, -12], eave: 12.6, pitch: 0.64 },
  { from: [0.05, -12], to: [0.05, -4], eave: 12.1, pitch: 1.04 },
]
const kingLean: Plane = { from: p.south, to: p.bend, eave: 10.8, pitch: 0.7 }
const wingEave = 12.5
const wingRoof: Plane[] = (
  [
    [p.fold, p.point],
    [p.point, p.wing],
    [p.wing, p.nook],
    [[1.35, -8.4], p.fold],
  ] satisfies [Vec2, Vec2][]
).map(([from, to]) => ({ from, to, eave: wingEave, pitch: 0.75 }))

export function cornerHouse(k: Kit, site: Feature) {
  const line = frontLine(0),
    { w } = line,
    main = roof
  const on = (l: Line, paint: (f: Face) => void) => face(k, site, l, datum, paint)
  const storeys = (x: number, wide: number) =>
    [
      [5.22, 6.97],
      [8.18, 9.95],
    ].map(([sill, head]) => hole(x, wide, sill, head, 0.2))
  const lights = (list: Hole[]) => {
    for (const o of list) {
      sash(k, o, 1, chalk)
      lintel(k, o, chalk)
    }
  }

  on(line, (f) => {
    const upper = storeys(2.5, 1.17)
    wall(k, 0, w, f.base, 1.1, tar, [], true)
    wall(k, 0, w, 1.1, 10.75, tint, upper, false, white)
    lights(upper)
    cantedBay(k, f, cornerBay.at, { ...stoneBay, ...cornerBay, base: tint, plinth: 1.87 })
    k.at(cornerBay.at, 0, cornerBay.out, 0, () => k.box(0, 1.5, 0.012, 1.5, 0.3, 0.05, chalk))
    k.rod(0, 5.06, 0.02, w, 5.06, 0.02, 0.014, black, 5)
    streetPlate(k, 0.52, 4.42, 0.84, 'Jesus Lane')
    dentils(k, 0, w, main.eave, tint)
    gutter(k, 0, w, main.eave)
    railing(k, f, [0.12, area], [w, area], 'hoops', { high: 0.12, tint: 'portland:#94938a' })
    railing(k, f, [0.12, 0.08], [0.12, area - 0.04], 'hoops', { high: 0.12, tint: 'portland:#94938a' })

    // The main roof with its verge over the splay, then the ranges behind it.
    const at = ([s, v]: Vec2): Vec2 => [s, v]
    const over = 0.24,
      fall = (main.ridge - main.eave) / main.at
    const y = (v: number) => main.ridge - Math.abs(v + main.at) * fall
    const lid = (...points: Vec2[]) =>
      slope(k, slates, ...points.map(([s, v]): [number, number, number] => [s, y(v), v]))
    lid([-0.04, over], [w, over], [w, 0], [-0.04, 0])
    lid([0, 0], [w, 0], [w, -main.at], [-1.31, -main.at], [-1.31, -4.1], [-0.66, -1.25])
    lid([w, -9.68], [1.2, -9.68], [1.2, -main.at], [w, -main.at])
    lid([1.2, -6.6], [-1.31, -6.6], [-1.31, -main.at], [1.2, -main.at])
    ridgeRoll(k, -1.31, w, main.ridge, -main.at)
    lids(
      k,
      [
        [west + 0.16, -main.at],
        [-0.05, -main.at],
        [-0.05, -11.93],
        [west + 0.16, -12.14],
      ],
      backRange,
      at
    )
    k.box(ridgeAt, 13.47, (main.at + 11.95) / -2, 0.17, 0.1, 11.95 - main.at, '#74787b')
    lids(
      k,
      [
        [0.08, -12.02],
        [-1.06, -9.88],
        [-1.24, -8.3],
        [-1, -7.4],
        [1.2, -7.4],
        [1.2, -11.95],
      ],
      [kingLean],
      at
    )
    lids(
      k,
      [
        [-3.07, -4.07],
        [-3.12, -6.68],
        [-1.12, -8.62],
        [1.3, -8.6],
        [1.3, -4.07],
      ],
      wingRoof,
      at
    )
  })

  // The splay and the side of the main range follow the slope of the roof.
  const rake = (v: number) => main.ridge - Math.abs(v + main.at) * ((main.ridge - main.eave) / main.at)
  on(wallBetween(p.splay, p.east), (f) => {
    wall(k, 0, f.w, f.base, 1.1, tar, [], true)
    wall(k, 0, f.w, 1.1, 10.7, tint)
    slant(k, 0, f.w, 10.7, 10.7, rake(p.splay[1]), rake(0))
    verge(k, f.w, rake(p.splay[1]), rake(0))
    k.rod(0, 5.06, 0.02, f.w, 5.06, 0.02, 0.014, black, 5)
    k.rod(f.w * 0.3, 1.2, 0.02, f.w * 0.3, 5.06, 0.02, 0.012, black, 5)
  })
  on(sideWall, (f) => {
    const upper = storeys(1.62, 0.96),
      attic = hole(0.8, 0.82, 10.72, 11.95, 0.2)
    wall(k, 0, f.w, f.base, 1.1, tar, [], true)
    const [high, end] = [rake(p.nook[1]), rake(p.splay[1])],
      split = 1.34,
      mid = high + ((end - high) * split) / f.w
    wall(k, 0, f.w, 1.1, 11.4, tint, [...upper, attic], false, white)
    wall(k, 0, split, 11.4, 12, tint, [attic], false, white)
    slant(k, 0, split, 12, 12, high, mid)
    slant(k, split, f.w, 11.4, 11.4, mid, end)
    verge(k, f.w, high, end)
    lights([...upper, attic])
    cantedBay(k, f, sideBay.at, brickBay)
    k.at(sideBay.at, 0, sideBay.out, 0, () => basement(k, 0.84))
  })
  // The gable of the main range beyond the angle shows over the roof of the wing.
  on(wallBetween([p.nook[0], -6.4], p.nook), (f) =>
    flat(
      k,
      [
        [0, 11.6],
        [f.w, 11.6],
        [f.w, rake(-4.1)],
        [f.w - 0.62, main.ridge],
        [0, rake(-6.4)],
      ],
      0,
      tint
    )
  )

  on(nookWall, (f) => {
    const way = hole(f.w - 0.66, 0.96, 1.06, 3.85, 0.24),
      pane = hole(f.w - 0.66, 1.02, 5.22, 6.97, 0.2)
    wall(k, 0, f.w, f.base, 1.06, tar, [], true)
    wall(k, 0, f.w, 1.06, wingEave, tint, [way, pane], false, white)
    redDoor(k, way)
    lintel(k, way, chalk, { w: 1.3 })
    lights([pane])
    for (const y of [9.1, 11.4]) k.box(0.62, y, 0.008, 0.24, 0.17, 0.016, '#3a3733')
    k.box(0.22, 2.2, 0.03, 0.12, 0.17, 0.05, '#2b2b2b')
    gutter(k, -0.1, f.w, wingEave)
    // The stone step fills the angle between the door and the bay.
    const low = Math.min(...doorStep.map(([u, v]) => f.ground(f.w - u, v))) - 0.2,
      top = 1.02
    const edge = doorStep.map(([u, v]): Vec2 => [f.w - u, v])
    k.at(0, top, 0, 0, () => {
      for (let i = 2; i < edge.length; i++) slab(k, edge[0], edge[i - 1], edge[i], '#a3a196')
    })
    edge.slice(2).forEach((b, i) => {
      const a = edge[i + 1],
        [l, r] = a[0] < b[0] ? [a, b] : [b, a]
      k.at((l[0] + r[0]) / 2, 0, (l[1] + r[1]) / 2, Math.atan2(l[1] - r[1], r[0] - l[0]), () => {
        const run = Math.hypot(r[0] - l[0], r[1] - l[1])
        k.box(0, (top + low) / 2 - 0.01, -0.1, run, top - low - 0.02, 0.2, 'portland:#96948a')
        k.box(0, top - 0.05, -0.08, run + 0.02, 0.09, 0.22, 'portland:#a8a599')
      })
    })
  })
  on(wallBetween(p.point, p.wing), (f) => {
    const x = f.w - 1.1
    const all = [hole(x, 0.96, 2.02, 3.95, 0.2), ...storeys(x, 0.96), hole(x, 0.9, 10.72, 11.95, 0.2)]
    wall(k, 0, f.w, f.base, 1.1, tar, [], true)
    wall(k, 0, f.w, 1.1, wingEave, tint, all, false, white)
    lights(all)
    k.at(x, 0, 0, 0, () => basement(k, 0.96))
    gutter(k, -0.06, f.w + 0.1, wingEave)
  })
  on(foldWall, (f) => {
    wall(k, 0, f.w, f.base, 1.1, tar, [], true)
    wall(k, 0, f.w, 1.1, wingEave, sunny)
    cantedBay(k, f, foldBay.at, { ...brickBay, stone: sunny, base: sunny })
    gutter(k, 0, f.w + 0.06, wingEave)
  })
  const kingTar = 1.26
  on(wallBetween(p.bend, p.fold), (f) => {
    wall(k, 0, f.w, f.base, kingTar, tar, [], true)
    wall(k, 0, f.w, kingTar, 10.7, sunny)
    slant(k, 0, f.w, 10.7, 10.7, kingLean.eave, heightOn(kingLean, p.fold), sunny)
    verge(k, f.w, kingLean.eave, heightOn(kingLean, p.fold))
    // Small blue plate beside the bay. Its text is too small to read in the photographs.
    k.box(f.w * 0.5, 1.75, 0.012, 0.16, 0.2, 0.02, 'enamel:#3f7596')
  })
  on(wallBetween(p.south, p.bend), (f) => {
    const blind = hole(1.28, 0.92, 1.86, 3.97, 0.11)
    wall(k, 0, f.w, f.base, kingTar, tar, [], true)
    wall(k, 0, f.w, kingTar, kingLean.eave - 0.03, sunny, [blind])
    k.at(0, 0, -0.11, 0, () => wall(k, blind.x - 0.46, blind.x + 0.46, blind.sill, blind.head, 'stock:#d3cdb6'))
    lintel(k, blind, 'portland:#cdb083', { w: 1.26 })
    k.box(blind.x, blind.sill - 0.06, 0.03, 1.12, 0.12, 0.2, sillStone)
    streetPlate(k, 0.48, 4.34, 0.82, 'King Street')
    downpipe(k, 0.05, f.ground(0.1, 0.1) - 0.05, kingLean.eave - 0.3)
    k.rod(0, 6.1, 0.02, f.w, 6.2, 0.02, 0.012, black, 5)
    gutter(k, 0, f.w + 0.06, kingLean.eave)
  })

  // The end towards King Street with its chimney breast.
  const end = lineOf(southWest, spot(...p.south))
  on(end, (f) => {
    wall(k, 0, f.w, f.base, 10.7, sunny, [], true)
    flat(
      k,
      [
        [0, 10.7],
        [f.w, 10.7],
        [f.w, 12.1],
        [f.w - ridgeAt + 0.05, 13.45],
        [0, 12.62],
      ],
      0,
      sunny
    )
    const x = 1.56,
      wide = 1.3
    k.box(x, (f.base + 13.1) / 2, 0.08, wide, 13.1 - f.base, 0.28, sunny)
    k.at(x, 0, 0, 0, () => {
      shaft(k, 0, -0.16, wide - 0.06, 0.72, 12, 14.55, sunny)
      k.box(0, 14.58, -0.16, wide - 0.1, 0.06, 0.66, '#8d877b')
      pots(
        k,
        [-0.46, -0.23, 0, 0.23, 0.46].map((u) => [u, -0.16]),
        14.6,
        'matte:#c27a4e',
        0.36
      )
    })
  })
  // West side above the former public house, and the free side over the lean-to roof.
  const side = lineOf(spot(west, -4.9), southWest)
  on(side, (f) => {
    const low = 10.4,
      join = f.w - 2.62
    wall(k, 0, join, low, 12.6, sunny)
    wall(k, join, f.w, f.base, 12.6, sunny, [], true)
    k.box(f.w / 2, 12.52, 0.1, f.w, 0.12, 0.14, black)
    downpipe(k, join + 0.12, 3.4, 12.3)
  })
  on(wallBetween([0.05, -11.85], [0.05, -7.6]), (f) => wall(k, 0, f.w, 10.6, 12.12, sunny))
  on(wallBetween([0.05, -8.4], p.fold), (f) => {
    wall(k, 0, f.w, 10.8, wingEave, sunny)
    gutter(k, 0, f.w, wingEave)
  })

  // The strip of back wall between No. 71 and that range.
  on(lineOf(spot(4.92, -9.4), spot(west, -9.4)), (f) => {
    const small = hole(1.42, 0.66, 8.25, 9, 0.1)
    wall(k, 0, f.w, 1.5, 10.75, rearBrick, [small])
    sash(k, small, 1)
    dentils(k, 0, f.w, main.eave, rearBrick)
    gutter(k, 0, f.w, main.eave)
    downpipe(k, 0.12, 3.4, main.eave - 0.3)
    k.rod(0.75, 6.2, 0.09, 0.75, 9.3, 0.09, 0.05, black, 7)
    k.rod(0.75, 9.3, 0.09, 1.3, 9.75, 0.09, 0.05, black, 7)
    k.rod(0.75, 6.2, 0.09, 1.2, 5.8, 0.09, 0.05, black, 7)
  })
  const { at } = line
  lay(k, [at(0.1, -0.05), at(w, -0.05), at(w, area + 0.1), at(0.1, area + 0.1)], gravel)
  pavement(k, 0, area + 0.08)
  for (const piece of forecourt) lay(k, piece, footpath)
  return true
}

/** Brick between two lines, given by their heights at the left and the right end. */
const slant = (k: Kit, l: number, r: number, a: number, b: number, c: number, d: number, finish = tint) =>
  flat(
    k,
    [
      [l, a],
      [r, b],
      [r, d],
      [l, c],
    ],
    0,
    finish
  )
/** Dark edge under the slates of a verge. */
const verge = (k: Kit, w: number, left: number, right: number) =>
  k.box(
    w / 2,
    (left + right) / 2 - 0.06,
    0.03,
    Math.hypot(w, right - left),
    0.11,
    0.07,
    '#3b3a37',
    0,
    0,
    Math.atan2(right - left, w)
  )
/** White beam over a low light at the foot of a wall. */
function basement(k: Kit, w: number) {
  k.box(0, 1.55, 0.012, w + 0.3, 0.27, 0.05, chalk)
  k.box(0, 1.2, 0.008, w, 0.42, 0.02, '#26282a')
}
function slab(k: Kit, a: Vec2, b: Vec2, c: Vec2, finish: string) {
  const turn = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1])
  const [q, r] = turn < 0 ? [c, b] : [b, c]
  k.tri([a[0], 0, a[1]], [q[0], 0, q[1]], [r[0], 0, r[1]], 'portland:' + finish)
}
