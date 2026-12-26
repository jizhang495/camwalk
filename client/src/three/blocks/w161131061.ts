import type { Feature } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { rigid, terrain, type Kit } from '../kit'
import { archRing, roundHead } from '../regional/jesusLaneHouses'
import {
  brick,
  brickFace,
  chimney,
  darkLead,
  downpipe,
  glass,
  hole,
  lead,
  moulded,
  run,
  tiles,
  type Hole,
  type UV,
} from '../regional/parkerBrick'
import {
  gardenWall,
  greenDoor,
  house,
  houseWidth,
  railLine,
  wallDepth,
  wallTop,
} from '../regional/parkerCollegePlan'
import {
  arc,
  ballFinial,
  bowLights,
  curve,
  drum,
  entablature,
  gable,
  lobe,
  mirrored,
  mullioned,
  openwork,
  pale,
  roundCourses,
  sooty,
  spike,
  weathered,
  type Stone,
} from '../regional/parkerHouse'
import { dwarf, dwarfWall, streetRailings } from '../regional/parkerRailings'
import { cover } from '../regional/wallFrame'
import { sheet, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Emmanuel House, 1893 to 1894 by J. L. Pearson. Listed Grade II.
// https://britishlistedbuildings.co.uk/101125522-emmanuel-college-emmanuel-house-cambridge-market-ward
// Street front: https://www.geograph.org.uk/photo/6027806 (29 August 2018).
// West side and garden wall: https://www.geograph.org.uk/photo/711208 (22 February 2008).
// Garden front: https://www.geograph.org.uk/photo/2739511 (22 December 2011)
// and https://www.geograph.org.uk/photo/634101 (11 December 2007).
// Positions and heights are solved from the first three views against the
// mapped outline. They agree with each other to a few centimetres on the walls.
// The flat between the roof slopes follows the 2022 surface. No photograph
// shows the east gable squarely, the back of the link or the ground floor
// behind the garden wall, so the openings there are estimates.
const both = [-1, 1]
/** Street wall, west wall and the back of the street range. */
const S = 1.3,
  W = 17.6,
  E = 3.72,
  G = 12.72
/** Tops of the two moulded courses, the eaves and the crest of the roof. */
const first = 4.24,
  second = 8.04,
  eaves = 8.42,
  crest = 12.2

type Window = { o: Hole; lights: number; bars: number[]; stone?: Stone }
const window = (
  x: number,
  w: number,
  sill: number,
  head: number,
  lights: number,
  bars: number[],
  stone?: Stone
): Window => ({ o: hole(x, w, sill, head, 0.2), lights, bars, stone })

/** Brick wall with its windows and the moulded courses that cross it. */
function wall(
  k: Kit,
  w: number,
  y0: number,
  y1: number,
  windows: Window[],
  stone: Stone,
  { extra = [], courses = [first, second] }: { extra?: Hole[]; courses?: number[] } = {}
) {
  brickFace(k, 0, w, y0, y1, brick, [...windows.map((v) => v.o), ...extra], '#6f665a')
  for (const v of windows) mullioned(k, v.o, v.lights, v.bars, v.stone ?? stone)
  for (const y of courses) if (y > y0 && y < y1 + 0.1) entablature(k, 0, w, y, stone)
}
/** Roof plane from points as [along the front, back into the garden, height]. */
const plane = (k: Kit, points: Point[], paint = tiles) =>
  cover(
    k,
    points.map(([u, v, y]): Point => [u, y, -v]),
    paint
  )
/** Gutter along an eaves in wall space. */
const gutter = (k: Kit, x0: number, x1: number, y: number) =>
  k.box((x0 + x1) / 2, y, 0.1, x1 - x0, 0.09, 0.14, darkLead)

function streetFront(k: Kit, base: number) {
  // Single storey towards the Hostel.
  run(k, [0, 1.95], [E, 1.95], (w) => {
    const small = [0.72, 3.02].map((x) => window(x, 0.86, 2.08, 3.08, 2, [], weathered))
    wall(k, w, base, 3.75, small, sooty)
    k.box(w / 2, 3.66, 0.04, w, 0.12, 0.14, moulded)
    gutter(k, 0, w, 3.8)
  })
  run(k, [E, S], [7.4, S], (w) => {
    wall(
      k,
      w,
      base,
      eaves,
      [window(2.26, 2.68, 2.18, 3.6, 5, [2.96]), window(2.34, 1.59, 5.39, 7.33, 3, [6.47], weathered)],
      sooty
    )
    gutter(k, 0, w, eaves + 0.03)
    downpipe(k, w - 0.14, base, second - 0.7)
  })
  chimneyBreast(k, base)
  run(k, [9.72, S], [12.17, S], (w) => {
    wall(
      k,
      w,
      base,
      11.16,
      [
        window(1.26, 1.56, 2.13, 3.52, 3, [2.9]),
        window(0.95, 0.88, 5.42, 7.31, 2, [6.47]),
        window(1.11, 1.46, 9, 10.4, 3, [9.83], weathered),
      ],
      sooty
    )
    const line: UV[] = [
      [0, 11.18],
      [0.17, 11.18],
      ...arc(1.11, 11.2, 0.93, 0.76, 10),
      [2.06, 11.22],
      [w, 11.22],
    ]
    gable(k, line, 11.14, weathered.cap)
    ballFinial(k, 1.11, 12, -0.16, sooty.cap, 0.8)
    // Lead behind the round head, back to the main slope.
    for (let i = 2; i < line.length; i++) {
      const [[a, y], [b, Y]] = [line[i - 1], line[i]]
      sheet(k, [a, y - 0.05, -0.3], [b, Y - 0.05, -0.3], [b, Y - 0.05, -2.6], [a, y - 0.05, -2.6], lead)
    }
  })
  doorBay(k, base)
  run(k, [16.02, S], [W, S], (w) => {
    wall(k, w, base, eaves, [], sooty)
    gutter(k, 0, w + 0.12, eaves + 0.03)
  })
}

function chimneyBreast(k: Kit, base: number) {
  // The stack stands forward of the wall and narrows in two steps.
  const front = S - 0.27
  run(k, [7.4, front], [9.76, front], (w) => {
    const z = -0.24
    k.box(w / 2, (base + 5.9) / 2, z, w, 5.9 - base, 0.48, brick)
    k.box((w + 0.42) / 2, 7.6, z, w - 0.42, 3.4, 0.48, brick)
    // Stone weatherings on the shoulders.
    const side = (x: number, X: number, y: number, Y: number) => {
      const a = Math.min(x, X),
        b = Math.max(x, X),
        low = x < X
      const p: Point[] = low
        ? [
            [a, y, 0],
            [b, y, 0],
            [b, Y, 0],
          ]
        : [
            [a, y, 0],
            [b, y, 0],
            [a, Y, 0],
          ]
      k.tri(p[0], p[1], p[2], weathered.quoin)
      k.box(
        (a + b) / 2,
        (y + Y) / 2,
        z,
        Math.hypot(b - a, Y - y) + 0.06,
        0.07,
        0.54,
        weathered.quoin,
        0,
        0,
        Math.atan2(low ? Y - y : y - Y, b - a)
      )
    }
    side(0, 0.42, 5.9, 7.02)
    side(w, w - 0.26, 9.3, 9.86)
    side(0.42, 0.62, 9.3, 9.86)
    for (const y of [first, second]) entablature(k, y === second ? 0.42 - 0.03 : -0.03, w + 0.12, y, sooty, 0.4)
  })
  const x = 8.75
  chimney(k, x, -(front + 0.72), 1.5, 1.44, 9.28, 13.35, [3, 3])
  k.box(x, 12.66, -(front + 0.72), 1.64, 0.1, 1.58, weathered.quoin)
}

/** Round-headed door under the round bow, and the largest of the shaped gables. */
function doorBay(k: Kit, base: number) {
  run(k, [12.17, S - 0.08], [16.02, S - 0.08], (w) => {
    const x = 1.74,
      r = 0.475,
      spring = 2.44,
      floor = 0.72,
      open = hole(x, 2 * r, floor, spring + r, 0.32)
    wall(k, w, base, 11.3, [window(1.78, 1.84, 8.9, 10.33, 4, [9.72], weathered)], sooty, { extra: [open] })
    // Flat pilaster at the west end and a narrow one at the east.
    for (const [a, b] of [
      [0, 0.12],
      [w - 0.44, w],
    ])
      k.box((a + b) / 2, (first + 11.3) / 2, 0.012, b - a, 11.3 - first, 0.06, brick)
    door(k, x, r, spring, floor)

    const cx = 1.82,
      line: UV[] = [[0, 11.32], [0.18, 11.32], ...arc(cx, 11.34, 1.6, 1.58, 18), [3.46, 11.32], [w, 11.32]]
    gable(k, line, 11.28, weathered.cap)
    spike(k, cx, 12.94, -0.16, 1.1, weathered.cap)
    spike(k, 0.02, 11.36, -0.16, 0.5, sooty.cap)
    spike(k, w - 0.22, 11.36, -0.16, 0.5, weathered.cap)
    for (const s of both) k.box(cx + s * 1.68, 11.2, -0.06, 0.28, 0.2, 0.36, weathered.quoin)

    // First-floor bow on a moulded corbel.
    const z = -0.5,
      q = 1.44,
      half = 1.22
    drum(k, cx, z, q, [first, 5.02], half, brick)
    bowLights(k, cx, z, q, half - 0.05, 5, [5.16, 7.44], [6.16, 6.78], sooty)
    k.cyl(cx, 5.1, z, q - 0.04, q + 0.13, 0.12, weathered.frame, 32)
    k.cyl(cx, 5, z, q + 0.13, q + 0.06, 0.08, sooty.cap, 32)
    k.cyl(cx, 7.49, z, q + 0.02, q + 0.02, 0.12, sooty.frame, 32)
    roundCourses(k, cx, z, q, first, sooty)
    roundCourses(k, cx, z, q, second, sooty)
    // The corbel draws in to the wall in four hollow steps.
    for (const [y, h, a, b] of [
      [3.71, 0.1, 0.02, -0.1],
      [3.6, 0.12, -0.12, -0.3],
      [3.48, 0.12, -0.32, -0.54],
      [3.37, 0.1, -0.56, -0.8],
    ])
      k.cyl(cx, y, z, q + a, q + b, h, sooty.band, 32)
    drum(k, cx, z, q, [second, 8.92], half + 0.05, brick)
    k.cyl(cx, 8.98, z, q + 0.03, q + 0.1, 0.13, weathered.cap, 32)
    k.cyl(cx, 9.05, z, q - 0.12, q - 0.12, 0.03, darkLead, 32)
  })
}

function door(k: Kit, x: number, r: number, spring: number, floor: number) {
  const z = -0.3,
    leaf = '#33201b',
    mould = '#4a3028'
  roundHead(k, x, spring, r, r, 0.32, brick, '#5a5148')
  archRing(k, x, spring, r, r, 0.52, 0.012, sooty.band)
  for (const [a, wide, out] of [
    [r, 0.2, 0.03],
    [r + 0.2, 0.16, 0.08],
    [r + 0.36, 0.14, 0.15],
  ])
    archRing(k, x, spring, a, a, wide, out, sooty.frame)
  const n = 16
  // Outer edge of the hood mould.
  for (let i = 0; i < n; i++) {
    const t = ((i + 0.5) * Math.PI) / n
    k.box(
      x + (r + 0.5) * Math.cos(t),
      spring + (r + 0.5) * Math.sin(t),
      0.08,
      0.21,
      0.09,
      0.2,
      sooty.cap,
      0,
      0,
      t + Math.PI / 2
    )
  }
  k.box(x, spring + r + 0.24, 0.12, 0.2, 0.46, 0.2, sooty.cap)
  for (const s of both) {
    // Moulded brick jambs between a stone impost and a stone foot.
    k.box(x + s * (r + 0.1), (floor + spring) / 2, 0, 0.2, spring - floor, 0.06, moulded)
    k.box(x + s * (r + 0.28), (floor + spring) / 2, 0.03, 0.16, spring - floor, 0.1, moulded)
    k.box(x + s * (r + 0.25), spring - 0.04, 0.07, 0.56, 0.13, 0.26, sooty.cap)
    k.box(x + s * (r + 0.25), spring - 0.14, 0.05, 0.48, 0.07, 0.2, sooty.band)
    k.box(x + s * (r + 0.24), floor + 0.06, 0.08, 0.48, 0.34, 0.28, weathered.quoin)
  }
  // Panelled oak door in two parts under a lit fan.
  k.box(x, (floor + spring) / 2, z, 2 * r, spring - floor, 0.06, leaf)
  for (const [y, h, w, n] of [
    [spring - 0.42, 0.56, 0.32, 2],
    [spring - 0.88, 0.2, 0.74, 1],
    [spring - 1.2, 0.24, 0.74, 1],
    [spring - 1.51, 0.2, 0.74, 1],
  ])
    for (let i = 0; i < n; i++) {
      const u = x + (i - (n - 1) / 2) * 0.42
      k.box(u, y, z + 0.035, w, h, 0.03, mould)
      k.box(u, y, z + 0.045, w - 0.08, h - 0.08, 0.03, leaf)
    }
  k.box(x, spring + 0.02, z + 0.05, 2 * r, 0.08, 0.1, leaf)
  k.ball(x - 0.34, floor + 0.98, z + 0.07, 0.035, 0.035, 0.03, 'metal:#9a7f49')
  for (let i = 0; i < 12; i++) {
    const at = (j: number, q: number): Point => [
      x + q * Math.cos((j * Math.PI) / 12),
      spring + q * Math.sin((j * Math.PI) / 12),
      z + 0.02,
    ]
    k.tri([x, spring, z + 0.02], at(i, r), at(i + 1, r), glass)
  }
  for (let i = 1; i < 8; i++) {
    const t = (i * Math.PI) / 8
    k.box(x + 0.29 * Math.cos(t), spring + 0.29 * Math.sin(t), z + 0.035, 0.36, 0.03, 0.03, leaf, 0, 0, t)
  }
  for (let i = 0; i < 6; i++) {
    const t = ((i + 0.5) * Math.PI) / 6
    k.box(
      x + 0.15 * Math.cos(t),
      spring + 0.15 * Math.sin(t),
      z + 0.035,
      0.09,
      0.03,
      0.03,
      leaf,
      0,
      0,
      t + Math.PI / 2
    )
  }
  // Bell push and name slots. The slots are blank.
  k.box(x + r + 0.42, floor + 0.98, 0.1, 0.14, 0.24, 0.03, '#5b1d1a')
}

function westSide(k: Kit, base: number) {
  run(k, [W, S], [W, 5.27], (w) => {
    wall(
      k,
      w,
      base,
      eaves,
      [window(2.19, 1.6, 2.16, 3.54, 3, [2.9]), window(2.19, 1.82, 5.4, 7.33, 3, [6.3], sooty)],
      sooty
    )
    gutter(k, -0.12, w, eaves + 0.03)
    downpipe(k, w - 0.16, base, second - 0.75)
  })
  // Wing under a round gable.
  run(k, [W, 5.27], [19.4, 5.27], (w) => {
    wall(k, w, base, 9.78, [], sooty)
    gutter(k, 0, w - 0.3, 9.82)
    downpipe(k, 0.2, second + 0.1, 9.5, false, 'metal:#9aa2a6')
  })
  run(k, [19.4, 5.27], [19.4, 8.26], (w) => {
    wall(
      k,
      w,
      base,
      10.8,
      [window(1.5, 1.89, 5.32, 7.2, 4, [6.35]), window(1.5, 1.37, 8.87, 9.98, 3, [9.5], weathered)],
      sooty
    )
    const line: UV[] = [[0, 10.82], [0.4, 10.82], ...arc(1.5, 10.86, 1.08, 1.02, 14), [2.6, 10.82], [w, 10.82]]
    gable(k, line, 10.78, weathered.cap)
    ballFinial(k, 1.5, 11.9, -0.16, weathered.cap)
    for (const x of [0.2, w - 0.2]) k.box(x, 10.72, -0.08, 0.42, 0.16, 0.36, weathered.quoin)
  })
  run(k, [19.4, 8.26], [W, 8.26], (w) => wall(k, w, 4.3, 9.78, [], sooty))
  // One storey under an openwork parapet fills the corner to the garden.
  run(k, [19.44, 8.26], [19.44, 12.85], (w) => {
    wall(k, w, base, 4.62, [window(w / 2, 1.9, 1.7, 3.5, 4, [2.84])], pale)
    openwork(k, 0, w, 4.6, 5.24, pale)
  })
  run(k, [19.44, 12.85], [W, 12.85], (w) => {
    wall(k, w, base, 4.62, [], pale)
    openwork(k, 0, w, 4.6, 5.24, pale)
  })
  k.box((W + 19.3) / 2, 4.42, -(8.26 + 12.7) / 2, 19.3 - W, 0.08, 12.7 - 8.26, darkLead)
  // Gable above it, with two small windows seen over the garden wall.
  run(k, [17.7, 5.2], [17.7, G], (w) => {
    wall(k, w, 4.3, 8.5, [window(5.21, 0.98, 5.53, 6.97, 2, [6.36])], sooty, { courses: [second] })
    const cx = w / 2,
      line = shaped(cx, w / 2, 12.45),
      attic = window(5.03, 0.76, 8.55, 9.6, 2, [9.12])
    mullioned(k, attic.o, 2, attic.bars, weathered)
    gable(k, line, 8.48, pale.cap, 0.36, attic.o)
    spike(k, cx, 12.5, -0.16, 0.9, pale.cap)
  })
}
/** Hollow rake, a square shoulder and a second hollow rake to the point. */
function shaped(half: number, reach: number, top: number): UV[] {
  const s = reach / 2.72,
    a: UV = [half - reach, 9.4],
    b: UV = [half - 1.95 * s, 10.55],
    c: UV = [half - 1.16 * s, 10.95]
  return mirrored(
    [
      [half - reach, 9.4],
      ...curve(a, b, -0.09, 5),
      [half - 1.95 * s, 10.93],
      c,
      [half - 1.16 * s, 11.2],
      ...curve([half - 1.16 * s, 11.2], [half, top], -0.05, 5),
    ],
    half
  )
}

function gardenFront(k: Kit, base: number) {
  run(k, [W, 12.76], [13.86, 12.76], (w) => {
    wall(k, w, base, eaves, [], pale)
    gutter(k, 0, w, eaves + 0.03)
    downpipe(k, w - 0.42, base, second - 0.7)
  })
  bow(k, base)
  run(k, [10.55, G], [5.12, G], (w) => {
    const cx = 2.55,
      attic = window(cx, 1.7, 9.03, 10.18, 3, [9.62])
    wall(
      k,
      w,
      base,
      8.98,
      [window(2.67, 3.15, 1.56, 3.55, 5, [2.88]), window(2.6, 3.05, 5.38, 7.33, 5, [6.4])],
      pale
    )
    mullioned(k, attic.o, 3, attic.bars, pale)
    gable(k, shaped(cx, 2.6, 12.66), 8.96, pale.cap, 0.36, attic.o)
    spike(k, cx, 12.7, -0.16, 0.8, pale.cap)
    downpipe(k, 0.12, base, 8.7)
    for (const x of [0.72, w - 0.9]) k.box(x, 0.62, 0.005, 0.24, 0.1, 0.03, '#2b2421')
  })
  run(k, [5.12, G], [5.12, 8.4], (w) => {
    wall(k, w, base, 8.86, [], pale)
    gutter(k, 0, w, 8.9)
    downpipe(k, w - 0.3, base, second - 0.7)
  })
  // Door in the corner, under a stone arch.
  run(k, [5.12, 8.4], [E, 8.4], (w) => {
    const o = hole(w / 2, 0.92, 0.42, 2.75, 0.3)
    wall(k, w, base, 9.4, [], pale, { extra: [o] })
    gutter(k, 0, w, 9.44)
    k.box(o.x, 1.5, -0.27, 0.92, 2.2, 0.07, '#3b2a22')
    for (const y of [0.95, 1.9])
      for (const s of both) k.box(o.x + s * 0.21, y, -0.23, 0.3, 0.78, 0.02, '#4c372c')
    k.box(o.x, 2.86, 0.03, 1.36, 0.24, 0.16, pale.frame)
    for (const s of both) k.box(o.x + s * 0.57, 1.58, 0.01, 0.2, 2.35, 0.12, pale.quoin)
  })
  eastGable(k, base)
  run(k, [E, 6.93], [0, 6.93], (w) => {
    const o = hole(2.7, 0.95, 0.42, 2.6, 0.2)
    wall(k, w, base, 3.75, [window(1.1, 0.9, 1.7, 2.9, 2, [2.45], pale)], pale, { extra: [o] })
    k.box(o.x, 1.5, -0.17, 0.95, 2.2, 0.06, '#3b2a22')
    k.box(o.x, 2.7, 0.02, 1.3, 0.2, 0.14, pale.frame)
    gutter(k, 0, w, 3.8)
  })
}

/** Shaped gable end over the link, with a scroll on either side. */
function eastGable(k: Kit, base: number) {
  run(k, [E, 8.4], [E, S], (w) => {
    wall(k, w, base, 9.02, [window(0.8, 0.86, 5.4, 7.33, 2, [6.47])], pale)
    const c = w / 2
    const half: UV[] = [
      [0, 9.46],
      [0.34, 9.46],
      ...curve([0.34, 9.46], [0.8, 10.7], -0.16, 5),
      [1.04, 10.86],
      ...curve([1.04, 10.86], [1.62, 11.85], 0.14, 5),
      [1.95, 12.05],
      ...curve([1.95, 12.05], [c, 12.92], 0.1, 6),
    ]
    const attic = window(c, 0.96, 9.1, 10.34, 2, [9.76])
    mullioned(k, attic.o, 2, attic.bars, pale)
    gable(k, mirrored(half, c), 9, sooty.cap, 0.36, attic.o)
    ballFinial(k, c, 12.95, -0.16, weathered.cap)
    for (const x of [0.17, w - 0.17]) {
      k.box(x, 9.2, -0.1, 0.44, 0.4, 0.42, brick)
      k.box(x, 9.46, -0.1, 0.54, 0.12, 0.52, sooty.cap)
      k.cyl(x + (x < c ? 0.36 : -0.36), 9.72, -0.16, 0.15, 0.15, 0.4, sooty.cap, 12, Math.PI / 2)
    }
  })
}

/** Three storeys of the round garden bow under a parapet of half-round lobes. */
function bow(k: Kit, base: number) {
  const [u, r, half] = [12.23, 1.68, Math.PI / 2]
  k.at(u, 0, -G, Math.PI, () => {
    drum(k, 0, 0, r, [base, 1.38], half, brick, 18)
    for (const [low, sill] of [
      [first, 5.06],
      [second, 8.78],
    ])
      drum(k, 0, 0, r, [low, sill], half, brick, 18)
    for (const [span, bars] of [
      [[1.56, 3.6], [2.88]],
      [
        [5.2, 7.42],
        [6.14, 6.76],
      ],
      [[8.92, 10.12], [9.54]],
    ] as [UV, number[]][]) {
      bowLights(k, 0, 0, r, half - 0.06, 9, span, bars, pale, [3, 6])
      k.cyl(0, span[0] - 0.08, 0, r - 0.03, r + 0.09, 0.16, pale.frame, 36)
      k.cyl(0, span[1] + 0.06, 0, r + 0.02, r + 0.02, 0.18, pale.quoin, 36)
    }
    for (const y of [first, second, 10.6]) roundCourses(k, 0, 0, r, y, pale, 36)
    // Parapet, then five lobes with scrolls between them.
    drum(k, 0, 0, r, [10.6, 11.42], half, brick, 18)
    drum(k, 0, 0, r - 0.24, [10.6, 11.42], -half, brick, 18)
    for (let i = 0; i < 5; i++) {
      const t = ((i - 2) * 2 * half) / 5
      k.at(r * Math.sin(t), 0, r * Math.cos(t), t, () => {
        lobe(k, 0.74, 11.44, 0.44, pale.cap)
        for (const s of both) k.cyl(s * 0.5, 11.5, -0.12, 0.085, 0.085, 0.3, pale.cap, 8, Math.PI / 2)
      })
    }
    for (let i = 0; i < 18; i++) {
      const t = half * ((2 * i + 1) / 18 - 1)
      k.at((r - 0.12) * Math.sin(t), 11.42, (r - 0.12) * Math.cos(t), t, () =>
        k.box(0, 0, 0, 0.31, 0.07, 0.36, pale.cap)
      )
    }
    k.cyl(0, 10.7, 0, r - 0.2, r - 0.2, 0.1, darkLead, 24)
    // Sides and flat of the tower where it runs back into the roof.
    k.box(0, 10.72, -1.3, 2 * r - 0.1, 0.1, 2.6, darkLead)
    for (const s of both) k.box(s * (r - 0.12), 9.7, -1.25, 0.22, 2.1, 2.5, brick)
  })
}

function roofs(k: Kit) {
  const n = 3.72,
    s = 6.2,
    rear = 9.3,
    steep = (crest - eaves) / 2.8,
    west = (u: number) => eaves + (17.75 - u) * steep,
    street = (v: number) => eaves + ((v - 1.2) * (crest - eaves)) / (n - 1.2),
    back = (y: number) => 1.2 + ((y - eaves) * (n - 1.2)) / (crest - eaves)
  // Street slope east of the gables, and the small hip beside the largest one.
  plane(k, [
    [E + 0.2, 1.2, eaves],
    [12.2, 1.2, eaves],
    [12.2, n, crest],
    [E + 0.2, n, crest],
  ])
  const cheek = 16.02,
    top = west(cheek),
    meet = back(top)
  plane(k, [
    [cheek, 1.2, eaves],
    [17.75, 1.2, eaves],
    [cheek, meet, top],
  ])
  plane(k, [
    [17.75, 1.2, eaves],
    [17.75, 7.9, eaves],
    [14.95, 7.9, crest],
    [14.95, 1.36, crest],
    [cheek, 1.36, top],
    [cheek, meet, top],
  ])
  // Brick cheek of the gable between the two slopes.
  const cheekFace: Point[] = [
    [cheek, street(1.3) - 0.1, -1.3],
    [cheek, top + 0.02, -meet],
    [cheek, top + 0.02, -1.3],
  ]
  k.tri(cheekFace[0], cheekFace[1], cheekFace[2], brick, [
    [1.3, eaves],
    [meet, top],
    [1.3, top],
  ])
  const dip = crest - (13 - 12.17) * steep
  plane(k, [
    [12.17, 1.36, dip],
    [13, 1.36, crest],
    [13, n, crest],
    [12.17, back(dip), dip],
  ])
  // Back slopes: over the link end, over the garden and into the west valley.
  plane(k, [
    [E + 0.2, 8.5, 9.4],
    [8.2, 8.5, 9.4],
    [8.2, s, crest],
    [E + 0.2, s, crest],
  ])
  plane(k, [
    [10.4, 12.88, eaves],
    [17.55, 12.88, eaves],
    [17.55, rear, crest],
    [10.4, rear, crest],
  ])
  plane(k, [
    [14.9, 5.3, eaves],
    [17.55, 5.3, eaves],
    [17.55, 7.9, crest],
    [14.9, 7.9, crest],
  ])
  // Wing behind the garden gable.
  const ridge = 12.36
  plane(k, [
    [5, 6.4, 8.86],
    [5, 12.6, 8.86],
    [8, 12.6, ridge],
    [8, 6.4, ridge],
  ])
  plane(k, [
    [10.7, 9, 9.1],
    [10.7, 12.6, 9.1],
    [8, 12.6, ridge],
    [8, 9, ridge],
  ])
  // Wing behind the round gable.
  for (const v of [5.16, 8.37])
    plane(k, [
      [14.6, v, 9.76],
      [19.3, v, 9.76],
      [19.3, 6.765, 11.36],
      [14.6, 6.765, 11.36],
    ])
  // Link.
  for (const v of [1.84, 7.04])
    plane(k, [
      [0, v, 3.76],
      [E, v, 3.76],
      [E, 4.44, 5.36],
      [0, 4.44, 5.36],
    ])
  // Lead flat between the slopes.
  for (const [a, b, c, d] of [
    [E + 0.2, 8.2, n, s],
    [8.2, 14.95, n, rear],
    [14.95, 17.55, 7.9, rear],
    [13, 14.95, 1.36, n],
  ])
    k.box((a + b) / 2, crest - 0.06, -(c + d) / 2, b - a, 0.1, d - c, '#686c6e')
  // Ridge tiles.
  const crown = '#6b4a3a',
    along = (a: Point, b: Point) => {
      const [du, dv, dy] = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
      k.at((a[0] + b[0]) / 2, (a[2] + b[2]) / 2 + 0.02, -(a[1] + b[1]) / 2, Math.atan2(dv, du), () =>
        k.box(0, 0, 0, Math.hypot(du, dv, dy), 0.11, 0.2, crown, 0, 0, Math.atan2(dy, Math.hypot(du, dv)))
      )
    }
  for (const [a, b] of [
    [
      [E + 0.2, n, crest],
      [9.9, n, crest],
    ],
    [
      [14.95, 1.36, crest],
      [14.95, 7.9, crest],
    ],
    [
      [14.95, 7.9, crest],
      [17.55, 7.9, crest],
    ],
    [
      [10.4, rear, crest],
      [17.55, rear, crest],
    ],
    [
      [E + 0.2, s, crest],
      [8, s, crest],
    ],
    [
      [8, 6.4, ridge],
      [8, 12.6, ridge],
    ],
    [
      [14.95, 6.765, 11.36],
      [19.3, 6.765, 11.36],
    ],
    [
      [0, 4.44, 5.36],
      [E, 4.44, 5.36],
    ],
    [
      [17.75, 1.2, eaves],
      [cheek, meet, top],
    ],
  ] as [Point, Point][])
    along(a, b)
  chimney(k, 4.85, -4.9, 1.1, 1.2, 11.4, 13.9, [2, 2])
  chimney(k, 15.5, -5.22, 1.8, 0.95, 9.9, 14.1, [4, 2])
  k.box(15.5, 13.4, -5.22, 1.94, 0.1, 1.09, weathered.quoin)
  chimney(k, 10.5, -10.7, 1.05, 1.4, 8.8, 14.95, [2, 4])
  k.box(10.5, 14.1, -10.7, 1.18, 0.1, 1.54, pale.quoin)
}

function onGround(k: Kit) {
  const strip = (u0: number, u1: number, v0: number, v1: number, y: number, tint: string) =>
    k.convexGround(
      [
        [u0, -v1],
        [u0, -v0],
        [u1, -v0],
        [u1, -v1],
      ],
      y,
      tint
    )
  strip(0, 12.96, railLine - 0.1, 2, 0.012, 'flags:#cfc6b6')
  streetRailings(k, 0, 12.96, [], 2.32)
  // West of the door the same low wall stands without railings.
  dwarfWall(k, 14.98, W, -railLine)
  k.box(
    (14.98 + W) / 2,
    dwarf - 0.36,
    -(railLine + S) / 2,
    W - 14.98 - 0.04,
    0.72,
    S - railLine + 0.05,
    'portland:#8f8577'
  )
  // Two stone steps to the door.
  k.box(13.9, 0.06, -(0.42 + S) / 2, 2.6, 0.2, S - 0.42, 'portland:#a89d8b')
  k.box(13.91, 0.17, -(0.86 + S + 0.3) / 2, 1.5, 0.32, S + 0.3 - 0.86, 'portland:#b1a695')
}

/**
 * Back edge of the mapped footway of Drummer Street in front of the garden wall,
 * as [along the front, back into the garden, height]. East of it the pavement of
 * Parker Street in parkerStreets.ts runs from its kerb to the wall.
 */
const kerbside: Point[] = [
  [36.4, -3, 0.01],
  [37.7, -2.7, 0.07],
  [40.2, -2.1, 0.07],
  [42.7, -1.5, 0.07],
  [44.6, -1.07, 0.07],
]
/** End of the setts along the garden wall of the college, from the kerb back to the wall. */
const settsEnd: Point[] = [
  [47.6, -1.04, 0.02],
  [47.48, -0.69, 0.064],
  [47.4, -0.12, 0.004],
  [45.14, 1.65, 0.004],
]
/** The real pavement runs back to the wall. */
function paveToWall(k: Kit) {
  const face = 1.5,
    flags = 'pavement:#cbc6ba'
  const rows = [
    ...kerbside.map(([u, v, y]): Point[] => [
      [u, v - 0.35, y - 0.05],
      [u, v - 0.02, y - 0.006],
      [u, Math.min(face - 0.01, v + 0.55), 0.004],
      [u, face, 0.004],
    ]),
    settsEnd,
  ].map((row) => row.map(([a, b, h]): Point => [a, h, -b]))
  for (let i = 1; i < rows.length; i++)
    for (let j = 1; j < 4; j++) {
      const [a, b] = [rows[i - 1][j - 1], rows[i - 1][j]],
        [c, d] = [rows[i][j - 1], rows[i][j]]
      k.tri(a, c, d, flags)
      k.tri(a, d, b, flags)
    }
}

/** Grey brick wall towards the roundabout, with a green door and the plate of the street. */
function boundary(k: Kit) {
  const stock = 'stock:#c4bfb8',
    old = 'stock:#a9a59e'
  for (let i = 1; i < gardenWall.length; i++) {
    const [a, b] = [gardenWall[i - 1], gardenWall[i]],
      length = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      const cuts = i === 1 ? [0, greenDoor.from, greenDoor.to] : [0]
      const part = (x0: number, x1: number, low = -0.4) => {
        const n = Math.max(1, Math.round((x1 - x0) / 3.3)),
          w = (x1 - x0) / n
        for (let j = 0; j < n; j++) {
          const x = x0 + (j + 0.5) * w,
            top = wallTop - 0.1
          k.box(x, (low + top) / 2, 0, w + 0.004, top - low, wallDepth, stock)
          k.box(x, wallTop - 0.07, 0, w + 0.003, 0.1, wallDepth + 0.05, old)
          k.box(x, wallTop, 0, w + 0.002, 0.05, wallDepth - 0.08, 'portland:#8b8577')
        }
      }
      if (cuts.length > 1) {
        part(0, cuts[1])
        part(cuts[1], cuts[2], greenDoor.h)
        part(cuts[2], length)
        const x = (cuts[1] + cuts[2]) / 2,
          w = cuts[2] - cuts[1],
          { h } = greenDoor
        k.box(x, h / 2, 0.02, w, h, 0.07, '#1f5a45')
        for (let j = 1; j < 8; j++)
          k.box(x - w / 2 + (w * j) / 8, h / 2, 0.058, 0.012, h - 0.04, 0.008, '#17463a')
        k.box(x, h - 0.03, 0.05, w, 0.06, 0.05, '#1b4d3d')
        k.box(x, 0.03, 0.06, w, 0.1, 0.24, 'portland:#a39b8c')
        k.ball(x + w / 2 - 0.12, 1.05, 0.08, 0.025, 0.025, 0.025, 'metal:#8d8a80')
        // Cast plate, as photographed on 29 August 2018.
        const sign = 0.78
        rigid(k, k.ground(sign, 0.3), () => {
          k.box(sign, 1.72, wallDepth / 2 + 0.012, 1.34, 0.19, 0.03, '#dfe1dc')
          k.sign(sign, 1.72, wallDepth / 2 + 0.03, 1.28, 0.165, 'PARKER STREET', '#dfe1dc', '#1f2224', 0, {
            pixelsPerMetre: 420,
            font: 'Georgia,serif',
            weight: 700,
            height: 0.68,
            border: false,
          })
        })
      } else part(0, length)
    })
  }
}

function houseMass(k: Kit, site: Feature) {
  const [x, z] = house.origin,
    level = foundationLevel(site)
  let base = 0
  if (k.scope === 'district')
    base = Math.min(
      ...[
        [house.at(0, S), house.at(houseWidth, S)],
        [house.at(19.4, 5.3), house.at(19.4, 12.8)],
        [house.at(19.4, 14.4), house.at(E, 14.4)],
      ].map(([a, b]) => wallProfile(a, b, level, -0.12).base)
    )
  k.at(x, 0, z, house.yaw, () => {
    streetFront(k, base)
    westSide(k, base)
    gardenFront(k, base)
    roofs(k)
    for (let i = 0; i < 2; i++)
      k.box(4.42, 0.2 - i * 0.14, -(8.55 + i * 0.28), 1.3 + i * 0.2, 0.36, 0.34, 'portland:#a89d8b')
    if (k.scope === 'district')
      terrain(k, () => {
        onGround(k)
        paveToWall(k)
      })
  })
  if (k.scope === 'district') terrain(k, () => boundary(k))
  return true
}

export default {
  id: 'w161131061',
  name: 'Emmanuel House, Emmanuel College',
  view: [557, -84, 564, -72.7, 6],
  mass: houseMass,
} satisfies BuildingDetail
