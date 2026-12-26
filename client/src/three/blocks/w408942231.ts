import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { slope, leadFlat, wesleyBrick } from '../regional/wesleyCourt'
import {
  above,
  archedDoor,
  brickwork,
  doorHole,
  downpipe,
  dressing,
  eaves,
  eavesRun,
  gable,
  lichen,
  lightHole,
  lowEaves,
  mullioned,
  overhang,
  pane,
  pitch,
  plinth,
  rangeEdge,
  ridge,
  slates,
  stack,
  storeys,
  stringCourse,
  type Door,
  type Hole,
  type Light,
} from '../regional/wesleyRanges'
import { lodgeBreast } from '../regional/wesleyRangesPlan'
import { panel, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The east range of Wesley House with the Principal's Lodge, 1925 to 1930 by
// Maurice Webb, and the east end of the north range. The long section of 2017
// shows the court side in full: three bays with a door under one lintel in the
// middle, and a gabled bay across the corner.
// https://historicengland.org.uk/listing/the-list/list-entry/1416617
// https://produzione.divisare.com/projects/379119-niall-mclaughlin-nick-kane-jesus-college (2017)
// https://cambridge2000.com/cambridge2000/html/0004/P4070648.html (north range, 2000)
// https://www.cowpergriffith.co.uk/wesley-college/ (upper court front, 2017)
// The garden side is known from the ground plan only. Its upper windows repeat
// the lower ones by estimate.
const { ground, first, second } = storeys
type Bay = Omit<Light, 'sill' | 'head'>
const floors = (b: Bay, levels: readonly Vec2[] = [ground, first, second]): Light[] =>
  levels.map(([sill, head]) => ({ ...b, sill, head }))
/** The three floors behind the low eaves of the north side. */
const lower: Vec2[] = [
  [1.25, 2.38],
  [4.22, 5.33],
  [6.2, 7.1],
]

function wall(
  k: Kit,
  l: number,
  r: number,
  base: number,
  high: number,
  lights: Light[],
  { doors = [] as Door[], solid = [] as Hole[], band = true, mixed = 0 } = {}
) {
  const gates = [...doors.map(doorHole), ...solid]
  brickwork(k, l, r, base, high, [...lights.map(lightHole), ...gates], { foot: true, mixed })
  plinth(k, l, r, base, gates)
  if (band) stringCourse(k, l, r)
  for (const o of lights) mullioned(k, o)
  for (const d of doors) archedDoor(k, d)
}

// The bay across the corner stands a little in front of the mapped wall.
const corner: [Vec2, Vec2] = [
  [314.2, -557.98],
  [315.58, -556.08],
]
const model: BuildingDetail = {
  id: 'w408942231',
  name: 'Principal’s Lodge, Wesley House',
  partOf: 'w408942229',
  view: [318, -586.4, 309, -567.4, 5],
  mass(k, site) {
    const p = site.points
    const side = (i: number, paint: (w: number, base: number, step: (x: number) => number) => void) =>
      rangeEdge(k, site, p[i], p[(i + 1) % p.length], paint)
    // Court front, from the corner bay to the chapel.
    side(1, (w, base, step) => {
      const middle = 7.3,
        lights = [
          ...floors({ x: 2.75, lights: 4, king: true }),
          ...floors({ x: 12, lights: 4, king: true }),
          ...floors({ x: middle, lights: 3 }, [first, second]),
        ]
      // Two pairs of lights and the door share one lintel.
      const pairs = [-1.33, 1.33].map(
        (u): Light => ({ x: middle + u, lights: 2, sill: 1.12, head: ground[1], tooth: false })
      )
      wall(k, 0, w, base, eaves, [...lights, ...pairs], {
        doors: [{ x: middle, step: step(middle), half: 0.5, spring: 1.62 }],
      })
      k.box(middle, ground[1] + 0.24, 0.03, 4.4, 0.13, 0.2, lichen)
      k.box(middle, 2.72, 0.04, 0.2, 0.3, 0.14, dressing)
      eavesRun(k, 0.4, w - 0.3)
      downpipe(k, 9.55, base, 7.3)
    })
    // East end of the north range.
    side(12, (w, base) => {
      wall(k, 0, w, base, eaves, [
        ...floors({ x: 1.6, lights: 3 }),
        ...floors({ x: 5.75, lights: 4 }),
        ...floors({ x: 9.7, lights: 3 }),
      ])
      eavesRun(k, 0, w - 0.4)
      downpipe(k, 0.12, base, 7.3)
    })
    rangeEdge(k, site, ...corner, (w, base, step) => {
      const x = w / 2
      wall(k, 0, w, base, eaves, floors({ x, lights: 2, tooth: false }, [first, second]), {
        doors: [{ x, step: step(x), half: 0.5, spring: 1.6 }],
      })
      gable(k, { x, half: w / 2, shoulder: 9.2, shelf: 0.14, apex: 11.3, from: eaves })
      k.at(0, 0, 0.02, 0, () => {
        mullioned(k, { x, sill: 9.05, head: 9.85, lights: 1, wide: 0.3, tooth: false })
        panel(k, x, 9.45, 0.004, 0.3, 0.8, pane)
      })
    })
    // Garden side. The plan shows two garden doors with steps and a chimney breast.
    side(3, (w, base, step) => {
      const s = w / 19.8
      const doors = [2.2, 9].map((x): Door => ({ x: x * s, step: step(x * s), half: 0.55, spring: 1.6 }))
      const upper = [2.2, 9, 12.9, 17].flatMap((x) =>
        floors({ x: x * s, lights: x === 9 || x === 2.2 ? 3 : 2 }, [first, second])
      )
      const low = [12.9, 17].flatMap((x) => floors({ x: x * s, lights: x === 17 ? 3 : 2 }, [ground]))
      wall(k, 0, w, base, eaves, [...upper, ...low], { doors, band: false })
      // Chimney breast between the garden doors.
      const { at, half, out } = lodgeBreast
      k.at(at * w, 0, out, 0, () => brickwork(k, -half, half, base, eaves, [], { foot: true }))
      for (const t of [-1, 1])
        k.at(at * w + t * half, 0, out / 2, (t * Math.PI) / 2, () =>
          brickwork(k, -out / 2, out / 2, base, eaves, [], { foot: true })
        )
      eavesRun(k, 0, w)
      downpipe(k, 14.9 * s, base, 7.3)
    })
    for (const i of [4, 5]) side(i, (w, base) => brickwork(k, 0, w, base, 8.4, [], { foot: true }))
    // North side, behind the railings.
    side(6, (w, base) => {
      const lights = [
        ...floors({ x: 4.3, lights: 2 }, lower),
        ...floors({ x: 7, lights: 2 }, lower),
        ...floors({ x: 12.4, lights: 2 }, lower),
        ...floors({ x: 9.8, lights: 1 }, lower.slice(1)),
      ]
      wall(k, 0, w, base, lowEaves, lights, {
        band: false,
        mixed: 5.5,
        doors: [{ x: 9.8, step: -0.4, half: 0.48, spring: 1.6, fan: true }],
      })
      eavesRun(k, 0.6, w, lowEaves, 0.4)
      downpipe(k, 11.2, base, 6.9)
    })
    side(7, (w, base) => brickwork(k, 0, w, base, 8.2, [], { foot: true, mixed: 5.5 }))
    side(8, (w, base) => {
      const x = w / 2,
        lights: Light[] = [
          { x, lights: 4, king: true, sill: 1.25, head: 2.38 },
          { x, lights: 4, king: true, sill: 4.22, head: 5.33 },
          { x, lights: 3, sill: 6.72, head: 7.8 },
        ]
      brickwork(k, 0, w, base, 8.2, lights.map(lightHole), { mixed: 6.5, foot: true })
      for (const o of lights) mullioned(k, o)
      gable(k, { x, half: w / 2, shoulder: 8.55, shelf: 0.62, apex: 10.75, from: 8.2 })
      panel(k, x, 9.1, 0.006, 0.24, 0.2, '#352b26')
      downpipe(k, w - 0.2, base, 8)
    })
    side(9, (w, base) => brickwork(k, 0, w, base, 8.2, [], { foot: true, mixed: 5.5 }))
    side(10, (w, base) => {
      wall(k, 0, w, base, lowEaves, floors({ x: 0.75, lights: 1 }, lower), { band: false, mixed: 5.5 })
      eavesRun(k, 0, w, lowEaves, 0.4)
    })
    above(k, site, () => {
      roof(k, p)
      stack(k, 319.6, -556.2, -0.2, 3, 11, 14.3)
      stack(k, 319.4, -542.6, -0.2, 3, 11, 14.2)
      stack(k, 316.4, -561.2, Math.PI / 2 - 0.05, 3, 10.8, 14.2)
    })
    return true
  },
}

/** Slopes around a lead flat, which the survey shows between the two ridges. */
function roof(k: Kit, p: Vec2[]) {
  const [O, E] = [p[12], p[0]],
    long = Math.hypot(E[0] - O[0], E[1] - O[1]),
    [c, s] = [(E[0] - O[0]) / long, (E[1] - O[1]) / long]
  const N = (u: number, d: number, y: number): Point => [O[0] + c * u + s * d, y, O[1] + s * u - c * d]
  const in_ = 3.2,
    peak = eaves + pitch * (in_ + overhang)
  // The court front runs from the corner to the chapel.
  const [A, B] = [p[1], p[2]],
    wide = Math.hypot(B[0] - A[0], B[1] - A[1]),
    [x, z] = [(B[0] - A[0]) / wide, (B[1] - A[1]) / wide]
  const W = (u: number, d: number, y: number): Point => [A[0] + x * u + z * d, y, A[1] + z * u - x * d]
  // Both eaves meet in the corner behind the diagonal bay.
  const meet = W(-0.53, -overhang, eaves),
    inner = W(-3.49, in_, peak)
  const west = W(wide, -overhang, eaves),
    stop = W(wide, in_, peak)
  const depth = 7.3,
    edge = lowEaves
  const far = N(22.9, 7.38, edge),
    farRidge = N(22.4, in_, peak)
  slates(k, N(0, -overhang, eaves), meet, inner, N(0, in_, peak))
  slates(k, meet, west, stop, inner)
  slates(k, far, N(0, depth, edge), N(0, in_, peak), farRidge)
  // Garden slope over the wall from the chapel to the lodge.
  const [C, D] = [p[3], p[4]],
    east = Math.hypot(D[0] - C[0], D[1] - C[1]),
    [u, v] = [(D[0] - C[0]) / east, (D[1] - C[1]) / east]
  const G = (t: number, d: number, y: number): Point => [C[0] + u * t + v * d, y, C[1] + v * t - u * d]
  slates(k, G(0, -overhang, eaves), G(east, -overhang, eaves), G(east, in_, peak), G(0, in_, peak))
  const lead = (...points: Point[]) => slope(k, leadFlat, ...points)
  lead(stop, G(0, in_, peak), G(east, in_, peak), farRidge, inner)
  for (const [a, b] of [
    [N(0, in_, peak), farRidge],
    [inner, stop],
    [G(0, in_, peak), G(east, in_, peak)],
  ])
    ridge(k, a, b)
  // The end of the garden slope and the step above the slates of the Greenhalgh Building.
  const foot = 8.2
  k.tri([D[0], foot, D[1]], [325.6, foot, -559.2], G(east, in_, peak), wesleyBrick)
  // The south end stands clear of the lower roof of the chapel.
  const end = [W(wide, 0, eaves - 0.1), G(0, 0, eaves - 0.1), G(0, in_, peak), stop]
  k.tri(end[0], end[1], end[2], wesleyBrick)
  k.tri(end[0], end[2], end[3], wesleyBrick)
  const q: Point[] = [[325.6, foot, -559.2], [326.45, edge, -564.3], farRidge, [325.6, peak, -559.2]]
  k.tri(q[0], q[1], q[2], wesleyBrick)
  k.tri(q[0], q[2], q[3], wesleyBrick)
  // Diagonal bay.
  const [a, b] = corner,
    tip: Point = [(a[0] + b[0]) / 2 + 0.06, 11.2, (a[1] + b[1]) / 2 - 0.05],
    t = (11.2 - eaves) / (peak - eaves),
    rear: Point = [meet[0] + (inner[0] - meet[0]) * t, 11.2, meet[2] + (inner[2] - meet[2]) * t]
  for (const [e, turn] of [
    [a, 1],
    [b, -1],
  ] as const) {
    const [head, low]: [Point, Point] = [
      [e[0] + 0.05, 9.15, e[1] - 0.03],
      [e[0] + 0.05, 8.3, e[1] - 0.03],
    ]
    slates(k, rear, tip, head)
    if (turn > 0) k.tri(head, rear, low, wesleyBrick)
    else k.tri(rear, head, low, wesleyBrick)
  }
  ridge(k, tip, rear)
  // North gable.
  const [l, r] = [p[8], p[9]],
    mid: Vec2 = [(l[0] + r[0]) / 2, (l[1] + r[1]) / 2 + 0.3],
    y = 10.55,
    low = 7.7
  const slopeAt = (h: number, px: number): number => {
    const d = in_ + (peak - h) / pitch
    return O[1] + (s / c) * (px - O[0]) - d
  }
  slates(
    k,
    [l[0] + 0.05, low, slopeAt(low, l[0])],
    [l[0] + 0.05, low, l[1] + 0.3],
    [mid[0], y, mid[1]],
    [mid[0], y, slopeAt(y, mid[0])]
  )
  slates(
    k,
    [r[0] - 0.05, low, r[1] + 0.3],
    [r[0] - 0.05, low, slopeAt(low, r[0])],
    [mid[0], y, slopeAt(y, mid[0])],
    [mid[0], y, mid[1]]
  )
  ridge(k, [mid[0], y, mid[1]], [mid[0], y, slopeAt(y, mid[0])])
}
export default model
