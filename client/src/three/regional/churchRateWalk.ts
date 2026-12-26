import type { Feature, Vec2 } from '../../geo'
import { elevation, masonry, type Opening, type Point } from '../blocks/botolphMasonry'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { flat, joinery } from './maltingHouse'
import { gardenWall } from './maltingLane'
import {
  at,
  arched,
  boards,
  eaves,
  gableHead,
  glass,
  iron,
  lead,
  opening,
  painted,
  pipe,
  pitched,
  plainWall,
  sillOf,
  stack,
  welsh,
  white,
} from './maltingLaneParts'
import {
  bay,
  bollards,
  conifer,
  courtWall,
  courtWallHigh,
  eastDoor,
  eastFront,
  gates,
  northFront,
  railingHigh,
  railings,
  row,
  rowPoint,
  walkWall,
  walkWallHigh,
} from './maltingLanePlan'
import { climber } from './wychfieldParts'

// The white house on the corner of Malting Lane and Church Rate Walk, and the
// yellow cottages behind it. The map divides the house between two outlines.
// Views used, all CC BY-SA 2.0 on Geograph: 4055266 (28 May 2014) for the north
// front, 6527671 (5 July 2020), 2162925 (16 November 2010) and 2203457
// (20 December 2010) for the cottages. Roofs follow the 1 m laser survey. The
// west and south sides of the house and the back of the cottages are estimates.
const yellow = 'stock:#fff0cc',
  plinth = '#e9e6dc',
  green = 'enamel:#1e5a42',
  greenSeam = 'enamel:#154333',
  clay = 'matte:#9c4a38',
  stone = 'stone:#e9e4d6'

const tall = { eaves: 8.65, crown: 9.95 }
const cottages = { eaves: 5.35, ridge: 7.25 }
const low = { east: 5.75, ridge: 8.3, west: 7.25, axis: 4.55 }

function whiteSash(k: Kit, o: Opening, cols = 2, rows = 2) {
  joinery(k, o, { cols, rows, sash: true })
  sillOf(k, o, stone, 0.1)
}
/** Two bearers under the eaves, in pairs. */
function consoles(k: Kit, w: number) {
  const n = Math.max(1, Math.round(w / 1.3))
  for (let i = 0; i < n; i++)
    for (const s of [-1, 1])
      k.box(((i + 0.5) / n - 0.5) * w + s * 0.14, tall.eaves - 0.17, 0.13, 0.1, 0.22, 0.26, stone)
  k.box(0, tall.eaves - 0.36, 0.012, w, 0.07, 0.05, stone)
}
/** Low iron guard along a sill or over a cornice. */
function guard(k: Kit, x: number, y: number, z: number, w: number, high: number, gap = 0.13) {
  const n = Math.max(2, Math.round(w / gap))
  for (let i = 0; i <= n; i++) {
    const end = i === 0 || i === n
    k.box(x + (i / n - 0.5) * w, y + high / 2, z, end ? 0.028 : 0.015, high, end ? 0.028 : 0.015, iron)
    if (end) k.cyl(x + (i / n - 0.5) * w, y + high + 0.05, z, 0.004, 0.024, 0.1, iron, 5)
  }
  for (const f of [0.12, 1]) k.box(x, y + high * f, z, w, 0.022, 0.026, iron)
}
/** One of the two hipped roofs of the white house, between t0 and t1 along the walk. */
function hipped(k: Kit, t0: number, t1: number, over0: number, over1: number) {
  const over = 0.34,
    y = tall.eaves - 0.02,
    mid = (t0 + t1) / 2,
    run = (t1 - t0) / 2
  const p = (t: number, d: number, h: number): Point => at(rowPoint(t, d), h)
  pitched(
    k,
    [p(t0 - over0, row.east - over, y), p(t0 - over0, row.far + over, y)],
    [p(t1 + over1, row.east - over, y), p(t1 + over1, row.far + over, y)],
    [p(mid, row.east + run, tall.crown), p(mid, row.far - run, tall.crown)],
    welsh,
    [true, true],
    '#b9bcbd'
  )
}

/** North part of the white house, with its canted bay to the lane. */
export function whiteHouse(k: Kit, site: Feature) {
  plainWall(k, site, northFront, tall.eaves, painted, northHoles(), (w, grade) => {
    const [left, right, middle] = northHoles()
    for (const o of [left, right, middle]) {
      whiteSash(k, o)
      for (const s of [-1, 1]) k.box(o.x + s * 0.42, o.sill - 0.15, 0.06, 0.12, 0.16, 0.12, stone)
    }
    // Pots along the sill of the window nearest the walk.
    for (let i = 0; i < 4; i++) {
      const x = left.x - 0.36 + i * 0.24
      k.box(x, left.sill + 0.07, 0.03, 0.2, 0.13, 0.13, 'matte:#a5583c')
      k.ball(x, left.sill + 0.2, 0.05, 0.14, 0.11, 0.1, i % 2 ? '#58713f' : '#6d8250')
    }
    for (const s of [-1, 1]) k.box((s * (w / 2 + bay.half)) / 2, 4.62, 0.006, w / 2 - bay.half, 0.045, 0.03, stone)
    consoles(k, w)
    canted(k, grade(0))
    k.box(-w / 2 + 0.16, 3.2, 0.012, 0.24, 0.2, 0.024, iron)
  }, painted) // prettier-ignore
  plainWall(k, site, eastFront, tall.eaves, painted, eastHoles(), (w, grade) => {
    const [door, ...windows] = eastHoles()
    for (const o of windows) whiteSash(k, o)
    consoles(k, w)
    pipe(k, -w / 2 + 0.25, grade(-w / 2 + 0.3), tall.eaves - 0.4, white)
    doorSteps(k, door, grade)
  }, painted) // prettier-ignore
  const west: [Vec2, Vec2] = [rowPoint(row.north, row.far), rowPoint(0, row.far)],
    holes = westHoles(1.65)
  plainWall(k, site, west, tall.eaves, painted, holes, (w) => {
    for (const o of holes) whiteSash(k, o)
    for (const o of holes.slice(2, 4)) guard(k, o.x, o.sill + 0.02, 0.14, o.w + 0.1, 0.32)
    k.box(0, 4.62, 0.006, w, 0.045, 0.03, stone)
    consoles(k, w)
  }, painted) // prettier-ignore
  hipped(k, row.north, 0, 0.34, 0.02)
  const y = tall.eaves - 0.05
  eaves(k, northFront, y, 0.34)
  eaves(k, eastFront, y, 0.34)
  eaves(k, west, y, 0.34)
  stack(k, rowPoint(-1.1, 9.4), [0.62, 1.2], [8.6, 10.9], painted, [[0.45, clay], [0.45, clay], [0.45, clay]]) // prettier-ignore
  if (k.scope === 'district') forecourt(k, site)
}
const northHoles = () => [
  opening(-2.28, 0.96, 6.3, 8.05, 0.12),
  opening(2.28, 0.96, 6.3, 8.05, 0.12),
  opening(0, 1.1, 6.12, 8.05, 0.12),
]
const eastHoles = () => [
  opening(eastDoor.x, eastDoor.w, eastDoor.high + 0.04, eastDoor.high + 2.6, 0.14),
  opening(eastDoor.x, 0.9, 6.35, 7.95, 0.12),
  opening(-1.4, 0.9, 6.35, 7.95, 0.12),
]
const westHoles = (x: number) =>
  [0.1, 2.35, 6.3].flatMap((sill, i) =>
    [-x, x].map((u) => opening(u, 0.96, sill, sill + [0.95, 2.35, 1.75][i], 0.12))
  )

/** Basement, tall windows with iron guards and a balcony on top. */
function canted(k: Kit, g: number) {
  const top = 5.45
  const corners: Vec2[] = [
    [-bay.half, 0],
    [-bay.front, bay.out],
    [bay.front, bay.out],
    [bay.half, 0],
  ]
  for (let i = 0; i < 3; i++) {
    const [a, b] = [corners[i], corners[i + 1]],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      const wide = i === 1 ? 1.24 : 0.72
      const holes = [opening(0, wide, 0.12, 1.12, 0.12), opening(0, wide, 2.42, 4.92, 0.12)]
      masonry(k, w, g - 0.3, top, painted, holes, painted)
      for (const o of holes) whiteSash(k, o, i === 1 ? 2 : 1)
      k.box(0, 2.26, 0.03, w + 0.04, 0.1, 0.1, stone)
      guard(k, 0, 2.44, 0.13, wide + 0.12, 0.3)
      // Moulded cornice under the balcony.
      k.box(0, 5.16, 0.02, w + 0.03, 0.06, 0.08, stone)
      for (let x = -w / 2 + 0.12; x < w / 2; x += 0.2) k.box(x, 5.36, 0.05, 0.08, 0.1, 0.12, stone)
      k.box(0, 5.48, 0.08, w + 0.14, 0.12, 0.28, stone)
      k.box(0, 5.58, 0.12, w + 0.2, 0.08, 0.38, stone)
      guard(k, 0, 5.62, 0.16, w + 0.12, 0.72)
    })
  }
  flat(k, corners.map(([x, z]): Point => [x, 5.61, z]), lead, [0, 1, 0]) // prettier-ignore
}
/** Stone steps with an iron rail to the raised ground floor. */
function doorSteps(k: Kit, door: Opening, grade: (x: number) => number) {
  const { x, wide, out, high } = eastDoor,
    foot = grade(x) - 0.2
  boards(k, x, door.sill, door.w - 0.1, 2.02, -0.1, 'enamel:#23302c', 'enamel:#18211e', 4)
  k.box(x, door.sill + 2.28, -0.12, door.w - 0.12, 0.42, 0.02, glass)
  k.box(x, door.sill + 2.05, -0.09, door.w, 0.07, 0.09, white)
  for (const s of [-1, 1])
    k.box(
      x + s * (door.w / 2 - 0.03),
      (door.sill + door.head) / 2,
      -0.09,
      0.07,
      door.head - door.sill,
      0.1,
      white
    )
  k.box(x, door.head + 0.12, 0.08, door.w + 0.4, 0.1, 0.24, stone)
  for (let i = 0; i < 3; i++) {
    const h = high - i * 0.18,
      d = out - (2 - i) * 0.27
    k.box(x, (foot + h) / 2 - i * 0.002, d / 2, wide - 0.002 * i, h - foot, d, 'stone:#c5bfae')
  }
  for (const s of [-1, 1]) {
    const u = x + s * (wide / 2 - 0.08)
    k.box(u, high + 0.5, 0.36, 0.03, 1, 0.03, iron)
    k.box(u, high + 0.12, out - 0.1, 0.03, 1, 0.03, iron)
    k.rod(u, high + 0.98, 0.02, u, high + 0.98, 0.36, 0.018, iron, 5)
    k.rod(u, high + 0.98, 0.36, u, high + 0.62, out - 0.1, 0.018, iron, 5)
  }
}

/** Gravel, a low white wall and wooden bollards between the house and the lane. */
function forecourt(k: Kit, site: Feature) {
  terrain(k, () =>
    k.convexGround(
      [
        [-392.9, 511.65],
        [-400.45, 510.25],
        [-400.6, 502.1],
        [-399.1, 501.8],
        [-392.5, 508.3],
      ],
      0.014,
      'aggregate:#d6bd94'
    )
  )
  const level = foundationLevel(site),
    ground = ([x, z]: Vec2) => walkHeight(x, z) - level
  courtWall.slice(1).forEach((q, i) => {
    const p = courtWall[i],
      y = (ground(p) + ground(q)) / 2,
      long = Math.hypot(q[0] - p[0], q[1] - p[1])
    k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, Math.atan2(p[1] - q[1], q[0] - p[0]), () => {
      k.box(0, y + courtWallHigh / 2 - 0.15, 0, long + 0.22, courtWallHigh + 0.3, 0.24, painted)
      k.box(0, y + courtWallHigh + 0.02, 0, long + 0.28, 0.07, 0.3, '#e6e2d6')
    })
  })
  for (const p of bollards) {
    const y = ground(p)
    k.box(p[0], y + 0.42, p[1], 0.13, 0.94, 0.13, 'matte:#8d8068', 0, 0.75)
    k.box(p[0], y + 0.78, p[1], 0.136, 0.045, 0.136, '#b8402e', 0, 0.75)
    k.cyl(p[0], y + 0.92, p[1], 0.03, 0.09, 0.06, 'matte:#8d8068', 4, 0, 0)
  }
  // Clipped conifer and two pots in the corner of the wall.
  const [x, z] = conifer,
    y = ground(conifer)
  k.cyl(x, y + 1.05, z, 0.1, 0.42, 1.5, '#5f7f3c', 9)
  k.cyl(x, y + 1.95, z, 0.01, 0.16, 0.42, '#6b8b45', 8)
  k.cyl(x, y + 0.16, z, 0.24, 0.19, 0.36, 'matte:#b0603f', 10)
  k.cyl(x - 0.75, y + 0.12, z - 0.35, 0.16, 0.12, 0.26, 'matte:#b0603f', 10)
  k.ball(x - 0.75, y + 0.36, z - 0.35, 0.24, 0.2, 0.24, '#7d9152')
}

/** The rest of the white house, its lower part beside the walk and the two yellow cottages. */
export function churchRateCottages(k: Kit, site: Feature) {
  southHouse(k, site)
  lowerPart(k, site)
  yellowCottages(k, site)
  if (k.scope !== 'district') return
  front(k, site)
  for (let i = 1; i < walkWall.length; i++) {
    const line: [Vec2, Vec2] = [walkWall[i], walkWall[i - 1]]
    // The plan holds the middle of the wall, its painter starts from the face.
    const [a, b] = line,
      l = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n: Vec2 = [(-(b[1] - a[1]) * 0.15) / l, ((b[0] - a[0]) * 0.15) / l]
    gardenWall(k, site, line.map(([x, z]): Vec2 => [x + n[0], z + n[1]]) as [Vec2, Vec2], walkWallHigh, 0.3, { bands: i === 3 }) // prettier-ignore
  }
  // Ivy hangs over the wall opposite the cottages.
  const [a, b] = [walkWall[3], walkWall[2]]
  elevation(k, site, a, b, () => {
    for (const [u, long, seed] of [
      [-9.5, 3.4, 3],
      [-1.5, 4.2, 7],
      [8.6, 2.6, 11],
    ])
      k.at(0, 0, 0.12, 0, () => climber(k, [u - long / 2, u + long / 2], [1.05, 2.5], { seed, leaves: 6 }))
  })
}

function southHouse(k: Kit, site: Feature) {
  const west: [Vec2, Vec2] = [rowPoint(0, row.far), rowPoint(row.tall, row.far)],
    holes = westHoles(1.25)
  plainWall(k, site, west, tall.eaves, painted, holes, (w) => {
    for (const o of holes) whiteSash(k, o)
    for (const o of holes.slice(2, 4)) guard(k, o.x, o.sill + 0.02, 0.14, o.w + 0.1, 0.32)
    k.box(0, 4.62, 0.006, w, 0.045, 0.03, stone)
    consoles(k, w)
    pipe(k, -w / 2 + 0.06, 0.1, tall.eaves - 0.4, iron)
  }, painted) // prettier-ignore
  // The garden front is exposed for 4.5 m, and above the lower part beyond.
  const south: [Vec2, Vec2] = [rowPoint(row.tall, row.far), rowPoint(row.tall, row.east)],
    rear = [0.75, 3.3, 6.3].map((sill, i) => opening(-1.75, 1, sill, sill + [1.75, 1.9, 1.7][i], 0.12))
  plainWall(k, site, south, tall.eaves, painted, rear, () => {
    for (const o of rear) whiteSash(k, o)
  }, painted) // prettier-ignore
  plainWall(k, site, [rowPoint(row.tall, row.east), rowPoint(0, row.east)], tall.eaves, painted) // prettier-ignore
  hipped(k, 0, row.tall, 0.02, 0.34)
  // Lead gutter between the two roofs.
  k.rod(
    ...at(rowPoint(0, row.east - 0.3), tall.eaves),
    ...at(rowPoint(0, row.far + 0.3), tall.eaves),
    0.09,
    lead,
    6
  )
  const y = tall.eaves - 0.05
  eaves(k, west, y, 0.34)
  eaves(k, south, y, 0.34)
  eaves(k, [rowPoint(row.tall, row.east), rowPoint(0, row.east)], y, 0.34) // prettier-ignore
}

/** Height of the long slope at d metres behind the line of the walk. */
const slopeAt = (d: number) => low.east + ((low.ridge - low.east) * d) / low.axis
function lowerPart(k: Kit, site: Feature) {
  // One end of the slope shows beside the tall house.
  elevation(k, site, rowPoint(0, 0), rowPoint(0, row.east), (w, base, grade) => {
    const g = grade(0)
    const holes = [opening(0.72, 0.62, g + 1.35, g + 2.2, 0.1), opening(0.72, 0.62, 3.75, 4.75, 0.1)]
    masonry(k, w, base, low.east, '#d9d4c6', holes)
    flat(k, [[-w / 2, low.east, 0], [w / 2, low.east, 0], [w / 2, slopeAt(row.east), 0]], '#d9d4c6', [0, 0, 1]) // prettier-ignore
    for (const o of holes) whiteSash(k, o)
    pipe(k, -w / 2 + 0.12, g, low.east - 0.1, white)
  })
  const east: [Vec2, Vec2] = [rowPoint(row.low, 0), rowPoint(0, 0)],
    holes = [-3.9, 3.6].flatMap((x) => [opening(x, 1, 0.85, 2.5, 0.1), opening(x, 1, 3.5, 5, 0.1)]),
    door = opening(0.4, 0.95, 0, 2.25, 0.12)
  plainWall(k, site, east, low.east, painted, [...holes, door], (w, grade) => {
    for (const o of holes) whiteSash(k, o, 3, 4)
    boards(k, door.x, grade(door.x), door.w - 0.1, 2.02, -0.09, 'enamel:#2b3a34', 'enamel:#1d2824', 5)
    k.box(door.x, 2.17, -0.06, door.w, 0.16, 0.09, white)
    pipe(k, w / 2 - 0.4, grade(w / 2 - 0.4), low.east - 0.1, iron)
    climber(k, [-w / 2 + 0.05, -w / 2 + 1.1], [0.3, 4.3], { seed: 4, leaves: 5 })
  }, painted) // prettier-ignore
  const south: [Vec2, Vec2] = [rowPoint(row.low, row.back), rowPoint(row.low, 0)]
  elevation(k, site, ...south, (w, base) => {
    const axis = w / 2 - low.axis
    masonry(k, w, base, low.east, painted)
    flat(k, [[-w / 2, low.east, 0], [w / 2, low.east, 0], [axis, low.ridge - 0.02, 0], [-w / 2, low.west - 0.02, 0]], painted, [0, 0, 1], low.east) // prettier-ignore
  })
  const back: [Vec2, Vec2] = [rowPoint(row.tall, row.back), rowPoint(row.low, row.back)],
    rear = [-1.7, 1.7].flatMap((x) => [opening(x, 1, 0.8, 2.4, 0.1), opening(x, 1, 4.2, 5.8, 0.1)])
  plainWall(k, site, back, low.west, painted, rear, () => {
    for (const o of rear) whiteSash(k, o, 3, 4)
  }, painted) // prettier-ignore
  const p = (t: number, d: number, y: number): Point => at(rowPoint(t, d), y),
    over = 0.24,
    end = row.low + 0.08
  const up: Point = [0, 1, 0]
  flat(k, [p(-0.1, -over, slopeAt(-over)), p(end, -over, slopeAt(-over)), p(end, row.east, slopeAt(row.east)), p(-0.1, row.east, slopeAt(row.east))], welsh, up) // prettier-ignore
  flat(k, [p(row.tall, row.east, slopeAt(row.east)), p(end, row.east, slopeAt(row.east)), p(end, low.axis, low.ridge), p(row.tall, low.axis, low.ridge)], welsh, up, 3.3) // prettier-ignore
  flat(k, [p(row.tall, row.back + 0.2, low.west - 0.12), p(end, row.back + 0.2, low.west - 0.12), p(end, low.axis, low.ridge), p(row.tall, low.axis, low.ridge)], welsh, up) // prettier-ignore
  k.rod(...p(row.tall, low.axis, low.ridge + 0.01), ...p(end, low.axis, low.ridge + 0.01), 0.075, welsh, 6)
  eaves(k, east, slopeAt(-over) - 0.03, over)
  eaves(k, back, low.west - 0.15, 0.2)
  stack(k, rowPoint(row.low - 0.55, low.axis), [1.1, 0.6], [7.6, 9.2], 'stock:#efe3c2', [[0.5, clay], [0.5, clay]]) // prettier-ignore
}

/** White-painted bricks of a flared flat arch. */
function flared(k: Kit, x: number, y: number, w: number, high: number, bow = 0) {
  const n = 7,
    grow = 0.11
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n - 0.5,
      lift = bow * (1 - 4 * t * t),
      wide = (w + grow * 2) / n
    k.box(
      x + t * (w + grow * 2),
      y + lift + high / 2,
      0.012,
      wide - 0.006,
      high,
      0.05,
      plinth,
      0,
      0,
      bow ? -t * 0.35 : 0
    )
  }
}
function yellowCottages(k: Kit, site: Feature) {
  const line: [Vec2, Vec2] = [rowPoint(row.south, row.front), rowPoint(row.low, row.front)],
    { eaves: high, ridge } = cottages
  const big = [opening(3.3, 1.42, 0.86, 2.62, 0.13), opening(3.3, 1.42, 3.34, 5.1, 0.13)],
    window = opening(-3.5, 1, 0.86, 2.5, 0.13),
    upper = [opening(-3.45, 0.9, 3.42, 5.06, 0.13), opening(-0.85, 0.86, 3.42, 5.1, 0.13)],
    little = opening(0.42, 0.52, 4.1, 5.06, 0.13)
  elevation(k, site, ...line, (w, base, grade) => {
    const g = grade(-0.85)
    const door = opening(-0.85, 0.86, g + 0.34, g + 2.66, 0.14),
      passage = opening(0.52, 0.9, g + 0.03, g + 1.98, 0.3),
      cellar = opening(3.3, 1.1, g + 0.02, g + 0.4, 0.1)
    masonry(k, w, base, high, yellow, [...big, window, ...upper, little, door, passage, cellar], plinth)
    for (const o of big) joinery(k, o, { cols: 4, rows: 4, sash: true })
    joinery(k, window, { cols: 3, rows: 4, sash: true })
    for (const o of upper) joinery(k, o, { cols: 3, rows: 4, sash: true })
    joinery(k, little, { cols: 2, rows: 4, sash: true, frame: 0.06 })
    for (const o of [...big, window, ...upper, little]) sillOf(k, o, plinth, 0.09)
    // A plain brick arch over the large window, painted ones over the others.
    for (let i = 0; i < 11; i++) {
      const t = (i + 0.5) / 11 - 0.5
      k.box(
        big[0].x + t * 1.62,
        big[0].head + 0.13,
        0.002,
        0.135,
        0.25,
        0.02,
        i % 2 ? 'stock:#f7dfae' : 'stock:#eed8a8',
        0,
        0,
        -t * 0.32
      )
    }
    flared(k, window.x, window.head, window.w, 0.32)
    flared(k, door.x, door.head, door.w, 0.36)
    arched(k, passage, 0.1, yellow, false, 'stock:#b9ae92')
    flared(k, passage.x, passage.head - 0.09, passage.w, 0.24, 0.09)
    // No. 2 and the boarded door of the passage beside it.
    boards(k, door.x, door.sill, door.w - 0.12, 1.92, -0.1, green, greenSeam, 4)
    k.box(door.x, door.sill + 1.96, -0.09, door.w - 0.1, 0.07, 0.09, white)
    k.box(door.x, door.sill + 2.15, -0.12, door.w - 0.12, 0.3, 0.02, glass)
    k.box(door.x, door.head - 0.03, -0.09, door.w - 0.1, 0.07, 0.09, white)
    for (const s of [-1, 1])
      k.box(
        door.x + s * (door.w / 2 - 0.03),
        (door.sill + door.head) / 2,
        -0.09,
        0.07,
        door.head - door.sill,
        0.1,
        white
      )
    k.sign(door.x, door.sill + 1.55, -0.066, 0.16, 0.16, '2', 'transparent', '#e9e4d2', 0, {
      border: false,
      weight: 700,
      height: 0.8,
    })
    k.box(door.x + 0.28, door.sill + 0.95, -0.06, 0.05, 0.05, 0.03, 'metal:#a58c52')
    boards(k, passage.x, passage.sill, passage.w, passage.head - passage.sill, -0.24, green, greenSeam)
    for (const [h, d] of [
      [0.32, 0.34],
      [0.16, 0.62],
    ])
      k.box(door.x, g + h / 2 - 0.1, d / 2, 1.05, h + 0.2, d, 'stone:#c5bfae')
    k.rod(door.x - 0.5, g + 1.15, 0.05, door.x - 0.5, g + 0.95, 0.58, 0.015, iron, 5)
    k.box(door.x - 0.5, g + 0.46, 0.58, 0.026, 1, 0.026, iron)
    // Cellar light in a white-painted foot, seen under the large window.
    k.box(3.3, g + 0.47, 0.015, 3.6, 0.09, 0.05, plinth)
    for (const [a, b] of [
      [1.5, 2.75],
      [3.85, 5.1],
    ])
      k.box((a + b) / 2, g + 0.12, 0.008, b - a, 0.62, 0.036, plinth)
    k.box(3.3, g + 0.21, -0.09, 1.1, 0.38, 0.02, '#3a4148')
    for (let i = 0; i < 9; i++) k.box(3.3 + (i / 8 - 0.5) * 1.02, g + 0.21, -0.06, 0.03, 0.38, 0.02, white)
    // Pots of geraniums on the sill.
    for (const [x, l] of [
      [3.35, 0.62],
      [2.85, 0.18],
      [3.86, 0.18],
      [-3.5, 0.66],
    ]) {
      k.box(x, 0.86 + 0.09, 0.02, l, 0.17, 0.15, 'matte:#b8633f')
      for (let i = 0; i < Math.ceil(l / 0.16); i++) {
        const u = x - l / 2 + 0.08 + i * 0.16
        k.ball(u, 1.09, 0.04, 0.11, 0.1, 0.1, '#5b7a3f')
        k.ball(u + 0.03, 1.18, 0.07, 0.05, 0.045, 0.05, i % 2 ? '#d1476a' : '#c5353b')
      }
    }
    // The black pipe between the two cottages, with its hopper.
    const px = 1.42
    pipe(k, px, grade(px), high - 0.1)
    k.box(px, high - 0.14, 0.09, 0.2, 0.2, 0.15, iron)
    k.cyl(px - 0.12, 2.9, 0.09, 0.11, 0.05, 0.2, iron, 7)
    pipe(k, px - 0.12, grade(px), 2.82)
    climber(k, [-w / 2 + 0.02, -w / 2 + 0.75], [g + 0.05, high - 0.3], { seed: 6, leaves: 12, rooted: true })
    climber(k, [1.65, 2.35], [g + 0.05, 1.9], { seed: 9, leaves: 11, rooted: true })
  })
  const back: [Vec2, Vec2] = [rowPoint(row.low, row.back), rowPoint(row.south, row.back)],
    rear = [-3.4, 0.4, 3.4].flatMap((x) => [opening(x, 1, 0.8, 2.4, 0.12), opening(x, 0.9, 3.4, 4.9, 0.12)])
  plainWall(k, site, back, high, yellow, rear, () => {
    for (const o of rear) {
      joinery(k, o, { cols: 3, rows: 4, sash: true })
      sillOf(k, o, plinth)
    }
  }, plinth) // prettier-ignore
  const deep = row.back - row.front,
    axis = row.front + deep / 2
  elevation(k, site, rowPoint(row.south, row.back), rowPoint(row.south, row.front), (w, base) => {
    masonry(k, w, base, high, yellow)
    gableHead(k, w / 2, high, ridge - 0.02, yellow)
  })
  const over = 0.24,
    y = high - (over * (ridge - high)) / (deep / 2),
    p = (t: number, d: number, h: number): Point => at(rowPoint(t, d), h),
    end = row.south + 0.08
  pitched(
    k,
    [p(row.low, row.front - over, y), p(end, row.front - over, y)],
    [p(row.low, row.back + over, y), p(end, row.back + over, y)],
    [p(row.low, axis, ridge), p(end, axis, ridge)],
    welsh
  )
  eaves(k, line, y - 0.03, over)
  eaves(k, back, y - 0.03, over)
  stack(k, rowPoint(row.south - 0.42, axis), [1, 0.62], [6.3, 8.5], 'stock:#efe3c2', [[0.62, clay], [0.58, clay], [0.42, '#55585a']]) // prettier-ignore
}

/** Hooped railings on a low kerb, gates and plants in front of the yellow cottages. */
function front(k: Kit, site: Feature) {
  const level = foundationLevel(site),
    ground = ([x, z]: Vec2) => walkHeight(x, z) - level
  const run = ([a, b]: [Vec2, Vec2], kerb: boolean) => {
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
      parts = Math.max(1, Math.round(long / 2.1))
    for (let j = 0; j < parts; j++) {
      const on = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      const [p, q] = [on(j / parts), on((j + 1) / parts)],
        size = long / parts,
        y = (ground(p) + ground(q)) / 2
      k.at((p[0] + q[0]) / 2, y, (p[1] + q[1]) / 2, Math.atan2(p[1] - q[1], q[0] - p[0]), () => {
        if (kerb) k.box(0, 0.02, 0, size + 0.02, 0.24, 0.16, 'stone:#b5ae9e')
        const n = Math.max(1, Math.round(size / 0.21)),
          step = size / n,
          top = railingHigh - step / 4
        for (const h of [0.2, railingHigh - 0.2]) k.box(0, h, 0, size, 0.026, 0.012, iron)
        // Each hoop joins two bars, and one plain bar stands between two hoops.
        for (let i = 0; i < n; i++) {
          const u = (i + 0.5) * step - size / 2,
            r = step / 4
          for (const s of [-1, 1]) k.box(u + s * r, (0.12 + top) / 2, 0, 0.014, top - 0.12, 0.014, iron)
          for (let c = 0; c < 4; c++) {
            const [f, g] = [(c / 4) * Math.PI, ((c + 1) / 4) * Math.PI]
            k.rod(
              u - Math.cos(f) * r,
              top + Math.sin(f) * r,
              0,
              u - Math.cos(g) * r,
              top + Math.sin(g) * r,
              0,
              0.007,
              iron,
              4
            )
          }
        }
        for (const s of j ? [1] : [-1, 1]) {
          k.box((s * size) / 2, 0.58, 0, 0.034, 1.12, 0.034, iron)
          k.ball((s * size) / 2, 1.19, 0, 0.04, 0.055, 0.04, iron)
        }
      })
    }
  }
  for (const line of railings) for (let i = 1; i < line.length; i++) run([line[i - 1], line[i]], true)
  for (const gate of gates) run(gate, false)
  // Loose shrubs in the two front gardens.
  for (const [t, d, w, h] of [
    [12.5, -0.55, 0.9, 0.7],
    [13.6, -0.3, 1, 0.55],
    [14.7, -0.6, 0.8, 0.6],
    [19.4, -0.5, 0.9, 0.75],
    [20.5, -0.35, 1.1, 0.85],
    [21.5, -0.6, 0.8, 0.6],
  ]) {
    const p = rowPoint(t, d),
      y = ground(p)
    k.ball(p[0], y + h * 0.4, p[1], w / 2, h * 0.6, w / 2.2, '#5c7440')
    k.ball(p[0] + 0.2, y + h * 0.62, p[1] - 0.15, w / 3, h * 0.45, w / 3, '#708a4c')
    k.ball(p[0] - 0.14, y + h * 0.95, p[1] + 0.1, 0.06, 0.05, 0.06, '#e3c23f')
  }
}
