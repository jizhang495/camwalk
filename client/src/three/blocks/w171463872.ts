import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { archRing, flatArch, paint, roundHead } from '../regional/jesusLaneHouses'
import {
  blindWindow,
  buff,
  cellarLight,
  downpipe,
  eaves,
  gardenWalls,
  gutter,
  raked,
  red,
  ridge,
  roofFaces,
  roundDoor,
  sashWindow,
  shutter,
  shutterGhosts,
  stack,
  stone,
  streetPlate,
  white,
  pavedFoot,
} from '../regional/emmanuelRoadParts'
import { emmanuelRoadWalls, garage, leanTo, leanToWall } from '../regional/emmanuelRoadPlan'
import { elevation, masonry, opening, panel, sheet, type Opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 7 to 12 Emmanuel Road with 1 Earl Street, one grey gault block of the mid
// 19th century. Fourteen bays in groups of five, three and six, with a brick
// pediment over No. 10. Historic England 1126213, whose text gives two
// storeys. The photographs and the 2022 survey show three.
// https://www.geograph.org.uk/photo/7807650 (16 July 2023, from Earl Street)
// https://www.geograph.org.uk/photo/7646300 (3 March 2023, from Victoria Street)
// https://www.geograph.org.uk/photo/1131374 (23 December 2008, the pediment)
// https://www.geograph.org.uk/photo/711187 (22 February 2008, the lean-to)
// Bay positions, storeys and stacks are fitted to the first three views together.
// The views leave the scale open. The eaves and ridge of the 2022 survey set it.
// The rear elevations are estimates.
const north = 'stock:#a2a097',
  middle = 'stock:#c9c5b3',
  south = 'stock:#bebaa9',
  dark = 'stock:#8b877a',
  rubbed = 'stock:#cfcab8',
  sooty = 'stock:#949186',
  plain = 'stone:#968b77'
/** Height of the wall top, the pediment corner and the ridge. */
const top = 9.2,
  shoulder = 9.56,
  apex = 10.96,
  crest = 11.6
const out = 0.34
/** Group of three bays under the pediment, from the Earl Street corner. */
export const centre = { from: 18.45, to: 27.95, relief: 0.12 }
type Bay = [s: number, kind: 'w' | 'd' | 'p', tint?: string]
/** Distance of each bay from the Earl Street corner, with its door colour. */
export const bays: Bay[] = [
  [2.5, 'w'],
  [6.1, 'd', '#1d2025'],
  [9.4, 'w'],
  [12.8, 'd', '#c9c8bc'],
  [16.1, 'w'],
  [19.95, 'd', '#a32c33'],
  [23.2, 'w'],
  [26.95, 'p'],
  [30.45, 'w'],
  [33.05, 'd', '#8fb0b4'],
  [36.1, 'w'],
  [38.85, 'd', '#737a63'],
  [41.55, 'w'],
  [44.15, 'd', '#7f9aa2'],
]
/** Stacks stand on the party walls. Distance along the front, pots and shaft height. */
const stacks: [number, [string, number, number?][], number][] = [
  [4.5, [['#3f3a36', 4, 0.3]], 12.95],
  [10.95, [['#4a433d', 5, 0.3]], 12.95],
  [
    17.35,
    [
      [buff, 3],
      ['#4a433d', 2],
    ],
    12.7,
  ],
  [27, [[red, 7, 0.78]], 13.05],
  [
    33.75,
    [
      [buff, 4],
      ['#3d3a38', 3],
    ],
    12.9,
  ],
  [39.75, [[buff, 6]], 12.95],
]

function group(
  k: Kit,
  w: number,
  base: number,
  grade: (x: number) => number,
  from: number,
  to: number,
  g: 0 | 1 | 2
) {
  const brick = [north, middle, south][g],
    mid = (from + to) / 2,
    wide = to - from
  const local = (s: number) => s - mid
  const rows: [number, number][] =
    g === 1
      ? [
          [0.88, 2.88],
          [4.27, 6.23],
          [7.36, 8.9],
        ]
      : [
          [0.88, 2.86],
          [4.2, 6.12],
          [7.09, 8.6],
        ]
  const own = bays.filter(([s]) => s > from && s < to)
  const windows = own.flatMap(([s, kind]) =>
    rows.flatMap(([a, b], i) =>
      i || kind === 'w' ? [opening(local(kind === 'p' ? s - 0.25 : s), i === 2 ? 0.95 : 1.02, a, b, 0.1)] : []
    )
  )
  const doors = own.filter(([, kind]) => kind === 'd'),
    passage = own.find(([, kind]) => kind === 'p')
  const spring = 2.3
  k.at(mid - w / 2, 0, g === 1 ? centre.relief : 0, 0, () => {
    const holes: Opening[] = [
      ...windows,
      ...doors.map(([s]) => opening(local(s), 0.94, base, spring + 0.47, 0.2)),
      ...(passage ? [opening(local(passage[0]), 1.04, base, 2.48, 0.3)] : []),
    ]
    masonry(k, wide, base, g === 1 ? shoulder : top, brick, holes, g === 1 ? '#d8d2c2' : paint)
    for (const o of windows) {
      const last = g === 2 && o.x > local(40)
      sashWindow(k, o, { arch: rubbed, sill: last ? plain : g === 1 ? stone : paint })
      // Bricks kept clean behind folded shutters, now painted out or gone.
      if (o.sill > 3 && ((g === 0 && o.x > local(5)) || (g === 2 && o.sill < 6 && !last)))
        shutterGhosts(k, o, dark)
    }
    for (const [s, , tint] of doors)
      roundDoor(k, local(s), grade(s - w / 2) + 0.13, {
        spring,
        wall: brick,
        ring: g === 0 ? white : rubbed,
        wide: g === 0 ? 0.27 : 0.24,
        relief: g === 0 ? 0.03 : 0.012,
        impost: white,
        tint: 'enamel:' + tint,
        ribs: g === 2 ? 3 : 0,
      })
    if (passage) {
      // The way through to the yards, shut by a boarded gate.
      const x = local(passage[0])
      for (const d of [-1, 1]) k.box(x + d * 0.51, (1.98 + base) / 2, -0.15, 0.03, 1.98 - base, 0.296, brick)
      roundHead(k, x, 1.96, 0.52, 0.52, 0.3, brick, brick)
      archRing(k, x, 1.96, 0.52, 0.52, 0.24, 0.008, rubbed)
      panel(k, x, (2.48 + base) / 2, -0.3, 1.04, 2.48 - base, '#15161a')
      const foot = grade(passage[0] - w / 2)
      for (let i = 0; i < 7; i++)
        k.box(x + (i - 3) * 0.147, foot + 1.05, -0.25, 0.135, 2, 0.05, 'enamel:#22242a')
      k.box(x, foot + 2.07, -0.24, 1.03, 0.07, 0.07, 'enamel:#22242a')
    }
    if (g === 1) {
      for (const s of [-1, 1])
        sheet(
          k,
          [(s * wide) / 2, base, s > 0 ? 0 : -centre.relief],
          [(s * wide) / 2, base, s > 0 ? -centre.relief : 0],
          [(s * wide) / 2, shoulder, s > 0 ? -centre.relief : 0],
          [(s * wide) / 2, shoulder, s > 0 ? 0 : -centre.relief],
          brick
        )
      pediment(k, wide, brick)
    }
  })
}

/** Brick pediment with a dentilled bed and raking courses. */
function pediment(k: Kit, w: number, brick: string) {
  const half = w / 2,
    slope = Math.atan2(apex - shoulder, half)
  k.tri([-half, shoulder, 0], [half, shoulder, 0], [0, apex, 0], brick)
  k.box(0, shoulder - 0.2, 0.035, w + 0.04, 0.075, 0.09, brick)
  k.box(0, shoulder - 0.03, 0.09, w + 0.22, 0.09, 0.2, 'stock:#b2ad9c')
  for (let i = 0, n = 40; i < n; i++)
    k.box(((i + 0.5) / n - 0.5) * w, shoulder - 0.12, 0.05, 0.11, 0.085, 0.1, brick)
  const run = Math.hypot(half, apex - shoulder) + 0.1
  for (const s of [-1, 1]) {
    const x = (s * half) / 2,
      y = (shoulder + apex) / 2
    k.box(x, y + 0.02, 0.07, run, 0.09, 0.16, brick, 0, 0, -s * slope)
    k.box(x, y + 0.13, 0.11, run + 0.08, 0.1, 0.34, 'stock:#b2ad9c', 0, 0, -s * slope)
    for (let i = 0; i < 17; i++) {
      const t = (i + 0.7) / 17.4
      k.box(
        s * half * (1 - t),
        shoulder - 0.075 + t * (apex - shoulder),
        0.05,
        0.1,
        0.075,
        0.1,
        brick,
        0,
        0,
        -s * slope
      )
    }
  }
}

function front(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const at = (s: number) => s - w / 2
  group(k, w, base, grade, 0, centre.from, 0)
  group(k, w, base, grade, centre.from, centre.to, 1)
  group(k, w, base, grade, centre.to, w, 2)
  // White shutters on the last bay before Earl Street. The lowest pair is panelled.
  for (const [a, b, slats] of [
    [0.9, 2.92, false],
    [4.22, 6.18, true],
    [7.11, 8.65, true],
  ] as [number, number, boolean][])
    for (const s of [-1, 1]) shutter(k, at(2.5) + s * 0.79, a, b, 0.5, '#e4e2d9', slats)
  for (const s of [41.55, 44.15])
    for (const d of [-1, 1])
      if (s < 44 || d < 0) shutter(k, at(s) + d * 0.76, 4.22, 6.14, 0.44, 'enamel:#33373b')
  // Soot low on the north end, over a foot of two stepped courses.
  const doors = [6.1, 12.8]
  let l = 0
  for (const r of [...doors.map((s) => s - 0.8), centre.from]) {
    k.box(at((l + r) / 2), (0.46 + base) / 2, 0.02, r - l, 0.46 - base, 0.1, sooty)
    k.box(at((l + r) / 2), 0.5, 0.01, r - l, 0.08, 0.08, sooty)
    l = r + 1.6
  }
  for (const s of [2.5, 30.45, 36.1])
    k.at(0, 0, s < 9 ? 0.07 : 0, 0, () => cellarLight(k, at(s), base, s < 9 ? sooty : dark))
  for (const s of [9.4, 16.1]) k.box(at(s), 0.12, 0.075, 0.7, 0.2, 0.02, '#77827c')
  k.box(at(23.2), 0.12, centre.relief + 0.01, 0.75, 0.16, 0.02, '#ddd9cf')
  for (const s of [0.24, centre.from - 0.2, 33.95, 37.5]) downpipe(k, at(s), top, base)
  eaves(k, at(-out), at(centre.from), top, out)
  eaves(k, at(centre.to), at(w + out), top, out)
}

/** Slate roof over the main block, in the frame of the front. The cross roof
 * of the pediment dies into the front slope. */
function roof(k: Kit, w: number, depth: number, rearLeft: number, rearRight: number) {
  const l = -w / 2,
    r = w / 2,
    mid = -depth / 2
  const front = top + 0.05,
    rear = top + 0.05
  const p: Point[] = [
    [l - out, front, out],
    [r + out, front, out],
    [r + out, rear, -rearRight - 0.42],
    [l - out, rear, -rearLeft - 0.42],
  ]
  const a: Point = [l + 3.9, crest, mid],
    b: Point = [r - 3.9, crest, mid]
  const slope = (crest - front) / (out - mid)
  const inner = (y: number) => out - (y - front) / slope
  const c = [centre.from - 0.06, (centre.from + centre.to) / 2, centre.to + 0.06].map((s) => s - w / 2)
  const relief = centre.relief + 0.1,
    foot = shoulder + 0.05,
    head = apex + 0.19
  roofFaces(k, [
    [p[0], [c[0], front, out], [c[0], foot, inner(foot)], [c[1], head, inner(head)], [c[1], crest, mid], a],
    [[c[2], front, out], p[1], b, [c[1], crest, mid], [c[1], head, inner(head)], [c[2], foot, inner(foot)]],
    [p[1], p[2], b],
    [p[2], p[3], a, b],
    [p[3], p[0], a],
  ])
  for (const [x, s] of [
    [c[0], 0],
    [c[2], 1],
  ])
    k.tri(
      ...((s
        ? [
            [c[1], head, relief],
            [x, foot, relief],
            [c[1], head, inner(head)],
          ]
        : [
            [x, foot, relief],
            [c[1], head, relief],
            [c[1], head, inner(head)],
          ]) as [Point, Point, Point]),
      'slate:#8b8c90'
    )
  for (const [x, s] of [
    [c[0], 0],
    [c[2], 1],
  ]) {
    const q: Point = [x, foot, inner(foot)],
      e: Point = [c[1], head, inner(head)],
      f: Point = [x, foot, relief]
    if (s) k.tri(f, q, e, 'slate:#8b8c90')
    else k.tri(q, f, e, 'slate:#8b8c90')
    // Upright cheek between the eaves of the houses and the pediment.
    const cheek: Point[] = [
      [x, top - 0.2, relief - 0.1],
      [x, top - 0.2, inner(foot)],
      [x, foot, inner(foot)],
      [x, foot, relief - 0.1],
    ]
    if (!s) cheek.reverse()
    sheet(k, cheek[0], cheek[1], cheek[2], cheek[3], middle)
  }
  ridge(k, a, b)
  for (const [i, e] of [
    [0, a],
    [1, b],
    [2, b],
    [3, a],
  ] as [number, Point][])
    ridge(k, p[i], e)
  ridge(k, [c[1], head, relief], [c[1], head, inner(head)])
  for (const [s, flues, high] of stacks)
    stack(k, s - w / 2, mid + 0.05, [0.78, 2.7], 10.2, high, s === 27 ? middle : south, flues)
}

function earlStreet(k: Kit, w: number, base: number, grade: (x: number) => number) {
  // The door belongs to 1 Earl Street. Only its edge shows in the 2023 view.
  const spring = 2.3,
    x = 4.8 - w / 2,
    blind = opening(6.92 - w / 2, 0.9, 4.06, 6.05, 0.08)
  masonry(k, w, base, top, north, [opening(x, 0.94, base, spring + 0.47, 0.2), blind], paint)
  roundDoor(k, x, grade(x) + 0.13, {
    spring,
    wall: north,
    ring: white,
    wide: 0.27,
    relief: 0.03,
    impost: white,
    tint: 'enamel:#dcdad0',
  })
  blindWindow(k, blind, '#8d8a82', stone)
  flatArch(k, blind, 0.3, 0.12, rubbed)
  for (const s of [-1, 1])
    k.at(blind.x + s * 0.225, 0, -0.07, 0, () => shutter(k, 0, 4.07, 6.03, 0.44, '#e4e2d9'))
  for (const [l, r] of [
    [-w / 2, x - 0.8],
    [x + 0.8, w / 2],
  ])
    k.box((l + r) / 2, (0.46 + base) / 2, 0.02, r - l, 0.46 - base, 0.1, sooty)
  eaves(k, -w / 2 - 0.4, w / 2 + out, top, out)
}

function victoriaStreet(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const spring = 2.28,
    x = 4.65 - w / 2,
    vent = opening(3.78 - w / 2, 0.46, 7.96, 8.4, 0.1)
  masonry(k, w, base, top, 'stock:#cfc09b', [opening(x, 0.86, base, spring + 0.43, 0.2), vent], paint)
  roundDoor(k, x, grade(x) + 0.14, {
    a: 0.43,
    spring,
    wall: 'stock:#cfc09b',
    ring: rubbed,
    impost: white,
    tint: 'enamel:#7f9aa2',
    ribs: 5,
  })
  panel(k, vent.x, 8.18, -0.08, 0.46, 0.44, '#5b5e5e')
  for (let i = 0; i < 6; i++) k.box(vent.x, 8.01 + i * 0.07, -0.04, 0.46, 0.012, 0.08, '#c9c6bb', 0.6)
  streetPlate(k, 0.95 - w / 2, 4.68, 1.2, 'Victoria Street')
  const pipe = 3.35 - w / 2
  downpipe(k, pipe, top, base)
  // Old waste pipes, one to the left and one towards the lean-to.
  k.rod(pipe - 1.35, 6.7, 0.08, pipe, 6.5, 0.08, 0.045, gutter, 8)
  k.rod(-w / 2 + 2.35, 3.27, 0.08, w / 2 + leanTo.wide, 3.1, 0.08, 0.04, gutter, 8)
  k.rod(-w / 2 + 2.35, 3.27, 0.08, -w / 2 + 2.35, 3.68, 0.08, 0.04, gutter, 8)
  for (const [u, v] of [
    [2.1, 3.46],
    [4.9, 3.52],
    [5, 6.44],
  ])
    k.cyl(u - w / 2, v, 0.03, 0.075, 0.075, 0.08, gutter, 10, Math.PI / 2)
  k.box(5.75 - w / 2, 1.3, 0.05, 0.05, 2.5, 0.06, gutter)
  eaves(k, -w / 2 - out, w / 2 + 0.4, top, out)
}

/** White lean-to behind No. 7, beside the return front. */
function leanToWing(k: Kit, w: number, base: number) {
  const { wide, deep, high, low } = leanTo,
    l = w / 2 + 0.02,
    r = l + wide
  k.at(0, 0, -0.06, 0, () => {
    raked(k, l, r, base, high, low, white)
    k.box((l + r) / 2, 0.1, 0.012, wide, 0.24, 0.03, 'stone:#55534e')
    k.at(r, 0, -deep / 2, Math.PI / 2, () => {
      panel(k, 0, (low + base) / 2, 0, deep, low - base, white)
      eaves(k, -deep / 2 - 0.06, deep / 2, low, 0.1)
    })
    k.at((l + r) / 2, 0, -deep, Math.PI, () => raked(k, -wide / 2, wide / 2, base, low, high, white))
    roofFaces(k, [
      [
        [r + 0.14, low - 0.02, 0.1],
        [r + 0.14, low - 0.02, -deep - 0.05],
        [l, high + 0.07, -deep - 0.05],
        [l, high + 0.07, 0.1],
      ],
    ])
    // Black verge board along the slope to the street.
    const rise = high - low
    k.box(
      (l + r) / 2,
      (high + low) / 2 + 0.01,
      0.04,
      Math.hypot(wide, rise) + 0.1,
      0.1,
      0.09,
      gutter,
      0,
      0,
      -Math.atan2(rise, wide)
    )
    const { long, high: top, depth, back } = leanToWall
    k.box(r + long / 2, (top + base) / 2, 0.06 - back - depth / 2, long, top - base, depth, white)
    k.box(l + 1.1, 1.72, 0.02, 0.42, 0.2, 0.02, '#c9bfa9')
  })
}

/** Sashes at the back. Positions are an estimate from the depth of the houses. */
function rear(k: Kit, w: number, base: number, brick: string, columns: number[], door?: number, wing = false) {
  const holes = columns.flatMap((x) => [
    ...(x === door || wing ? [] : [opening(x, 0.95, 1, 2.8, 0.1)]),
    // A wing stands against the two lower storeys.
    ...(wing ? [] : [opening(x, 0.95, 4.25, 6.05, 0.1)]),
    opening(x, 0.9, 7.1, 8.55, 0.1),
  ])
  masonry(
    k,
    w,
    base,
    top,
    brick,
    [...holes, ...(door === undefined ? [] : [opening(door, 0.92, base, 2.2, 0.14)])],
    paint
  )
  for (const o of holes) sashWindow(k, o, { arch: rubbed, sill: plain })
  if (door !== undefined) {
    k.box(door, (2.1 + base) / 2, -0.1, 0.84, 2.1 - base, 0.06, 'enamel:#3a4c46')
    k.box(door, 1.55, -0.065, 0.56, 0.8, 0.02, 'glass:#39434b')
  }
}

/** Lower wing: a pitched roof between its two long walls, closed by a gable. */
function wing(k: Kit, w: number, depth: number, wall: number, crown: number) {
  const l = -w / 2 - 0.16,
    r = w / 2 + 0.16
  roofFaces(k, [
    [
      [r, wall, 0.12],
      [r, wall, -depth],
      [0, crown, -depth],
      [0, crown, 0.12],
    ],
    [
      [l, wall, -depth],
      [l, wall, 0.12],
      [0, crown, 0.12],
      [0, crown, -depth],
    ],
  ])
  ridge(k, [0, crown, 0.1], [0, crown, -depth])
}

const model: BuildingDetail = {
  id: 'w171463872',
  name: '7–12 Emmanuel Road',
  view: [583, -172, 595.6, -157, 5],
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[12], p[13], (w, base, grade) => {
      front(k, w, base, grade)
      roof(k, w, 8.2, 8.46, 7.92)
    })
    elevation(k, site, p[11], p[12], (w, base, grade) => earlStreet(k, w, base, grade))
    elevation(k, site, p[13], p[0], (w, base, grade) => {
      victoriaStreet(k, w, base, grade)
      leanToWing(k, w, base)
    })
    // Back wall of the main block. Each wing covers the foot of one stretch.
    elevation(k, site, p[10], p[11], (w, base) => {
      rear(k, w, base, north, [-1.5, 1.5], 1.5)
      eaves(k, -w / 2, w / 2 + 0.4, top, 0.42)
    })
    elevation(k, site, p[9], p[10], (w, base) => masonry(k, w, base, top, north))
    elevation(k, site, p[8], p[9], (w, base) => {
      rear(k, w, base, north, [-2.6, 0.4, 3.1], 0.4)
      eaves(k, -w / 2, w / 2 + 0.6, top, 0.42)
    })
    elevation(k, site, p[5], p[8], (w, base) => {
      rear(k, w, base, north, [-1.3, 1.4], undefined, true)
      eaves(k, -w / 2, w / 2, top, 0.42)
    })
    elevation(k, site, p[4], p[5], (w, base) => {
      rear(k, w, base, middle, [-3.3, -0.3, 3], -0.3)
      eaves(k, -w / 2, w / 2, top, 0.42)
      downpipe(k, 1.5, top, base)
    })
    elevation(k, site, p[1], p[4], (w, base) => {
      rear(k, w, base, south, [-1.6, 1.5], undefined, true)
      eaves(k, -w / 2, w / 2, top, 0.42)
    })
    elevation(k, site, p[0], p[1], (w, base) => {
      // The lean-to hides the south half.
      const upper = [
          opening(-2.2, 0.9, 7.55, 8.55, 0.1),
          opening(2.2, 0.95, 4.25, 6.05, 0.1),
          opening(2.2, 0.9, 7.1, 8.55, 0.1),
        ],
        low = opening(2.2, 0.95, 1, 2.8, 0.1)
      masonry(k, w, base, top, south, [...upper, low], paint)
      for (const o of [...upper, low])
        sashWindow(k, o, { arch: rubbed, sill: plain, rows: o.head - o.sill < 1.2 ? 1 : 2 })
      eaves(k, -w / 2 - 0.4, w / 2, top, 0.42)
    })
    // Two-storey wing behind Nos 8 and 9.
    for (const i of [1, 3])
      elevation(k, site, p[i], p[i + 1], (w, base) => {
        const holes = [-3.6, 0, 3.4].flatMap((x) => [
          opening(x, 0.9, 0.95, 2.1, 0.1),
          opening(x, 0.85, 3, 3.95, 0.1),
        ])
        masonry(k, w, base, 4.3, south, holes, paint)
        for (const o of holes) sashWindow(k, o, { rows: 1, sill: plain })
        eaves(k, -w / 2, w / 2, 4.3, 0.14)
      })
    elevation(k, site, p[2], p[3], (w, base) => {
      masonry(k, w, base, 4.3, south)
      k.tri([-w / 2, 4.3, 0], [w / 2, 4.3, 0], [0, 5.65, 0], south)
      wing(k, w, 12.6, 4.35, 5.7)
      stack(k, 0, -4.2, [0.9, 0.62], 5, 7, south, [[red, 2, 0.5]])
    })
    // Yard range behind No. 10: a taller closet wing, then a low flat roof.
    const near = 4.4
    for (const i of [5, 7])
      elevation(k, site, p[i], p[i + 1], (w, base) => {
        const inner = i === 5 ? -w / 2 : w / 2 - near,
          outer = i === 5 ? -w / 2 + near : -w / 2
        const holes = [
          opening(inner + near / 2, 0.9, 0.95, 2.1, 0.1),
          opening(inner + near / 2, 0.85, 3.2, 4.3, 0.1),
        ]
        const low = opening(outer + 3, 1, 0.95, 1.95, 0.1),
          door = opening(outer + 6, 0.9, base, 2.05, 0.12)
        k.at(inner + near / 2, 0, 0, 0, () =>
          masonry(
            k,
            near,
            base,
            4.9,
            middle,
            holes.map((o) => ({ ...o, x: 0 })),
            paint
          )
        )
        k.at(outer + (w - near) / 2, 0, 0, 0, () =>
          masonry(
            k,
            w - near,
            base,
            2.75,
            middle,
            [low, door].map((o) => ({ ...o, x: o.x - outer - (w - near) / 2 })),
            paint
          )
        )
        for (const o of [...holes, low]) sashWindow(k, o, { rows: 1, sill: plain })
        k.box(door.x, (2.02 + base) / 2, -0.08, 0.86, 2.02 - base, 0.06, 'enamel:#4c5a4d')
      })
    elevation(k, site, p[6], p[7], (w, base) => {
      const d = 13.1
      masonry(k, w, base, 2.75, middle)
      k.box(0, 2.82, -(d - near) / 2, w + 0.16, 0.14, d - near + 0.16, 'matte:#6c6a64')
      k.at(0, 0, near - d, 0, () => {
        panel(k, 0, 3.8, 0, w, 2.2, middle)
        roofFaces(k, [
          [
            [-w / 2 - 0.12, 4.9, 0.14],
            [w / 2 + 0.12, 4.9, 0.14],
            [w / 2 + 0.12, 5.9, -near],
            [-w / 2 - 0.12, 5.9, -near],
          ],
        ])
        for (const s of [-1, 1]) {
          const q: Point[] = [
            [(s * w) / 2, 4.9, 0],
            [(s * w) / 2, 4.9, -near],
            [(s * w) / 2, 5.88, -near],
          ]
          k.tri(...((s > 0 ? q : [q[1], q[0], q[2]]) as [Point, Point, Point]), middle, [
            [0, 0],
            [near, 0],
            [near, 1],
          ])
        }
        k.box(0, 4.9, 0.14, w + 0.3, 0.1, 0.12, gutter)
      })
    })
    gardenWalls(k, 'w171463872')
    if (k.scope === 'district') yardGarage(k)
    pavedFoot(k, p[12], p[13], [5.5, 1.5])
    pavedFoot(k, p[13], p[0], [0, leanTo.wide + 1])
    pavedFoot(k, emmanuelRoadWalls.at(-1)!.b, p[12])
    return true
  },
}

// The council's 2014 appraisal of the Kite notes modern doors on the side
// garage of No. 12. The survey shows a low flat roof there. Size and place are
// estimates, because no photograph shows it.
function yardGarage(k: Kit) {
  const { a, b } = emmanuelRoadWalls.at(-1)!,
    { from, to, deep, high } = garage,
    w = to - from
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    at = (t: number): Vec2 => [a[0] + ((b[0] - a[0]) * t) / l, a[1] + ((b[1] - a[1]) * t) / l]
  const [x, z] = at((from + to) / 2)
  // The wall runs west to east, so its street side is the reverse frame.
  k.at(x, 0, z, yawOf(b, a), () => {
    const base = -0.3
    const doors = [-1, 1].map((s) => opening(s * 1.3, 2.3, base, 2.08, 0.12))
    masonry(k, w, base, high - 0.1, south, doors, paint)
    for (const o of doors) {
      panel(k, o.x, (2.08 + base) / 2, -0.12, 2.3, 2.08 - base, '#c3c5c0')
      for (let i = 1; i < 6; i++) k.box(o.x, 0.02 + i * 0.35, -0.11, 2.24, 0.025, 0.02, '#8d908c')
    }
    for (const s of [-1, 1])
      k.at((s * w) / 2, 0, -deep / 2, (s * Math.PI) / 2, () => masonry(k, deep, base, high - 0.1, south))
    k.at(0, 0, -deep, Math.PI, () => masonry(k, w, base, high - 0.1, south))
    k.box(0, high, -deep / 2, w + 0.24, 0.2, deep + 0.24, 'matte:#6c6a64')
  })
}
export default model
