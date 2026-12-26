import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { block, splay } from '../regional/chapelCourtStone'
import {
  brickCornice,
  brickStack,
  casement,
  copperDormer,
  gutter,
  lanternPipe,
  maufeBrick,
  maufeStone,
  maufeTile,
  opening,
  plinthStone,
  steel,
  steelLight,
  type Casement,
  type Slope,
} from '../regional/maufe'
import {
  both,
  light,
  panel,
  pierced,
  pitch,
  prism,
  rake,
  type Light,
  type Point,
} from '../regional/selwynStone'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// West range of North Court, St John's College, by Edward Maufe, 1938 to 1940.
// It bends with the edge of the court and ends in a blank gable beside the gate
// of the Master's Lodge, with a broad stack and a small carved figure.
// Placed by eye on https://www.geograph.org.uk/photo/5027359 (12 March 2016),
// https://www.geograph.org.uk/photo/3977499 (15 March 2014) and
// https://www.geograph.org.uk/photo/5224414 (18 June 2016).
// Floor heights are those of the north range of Chapel Court. The sides towards
// Chapel Court and the garden have not been seen, so they repeat its windows.
const eave = 9.62,
  crown = 15.1,
  stackTop = 17.2,
  wide = [1, 2.1, 1],
  rows: Vec2[] = [
    [1.52, 3.03],
    [4.6, 6.08],
    [7.5, 8.86],
  ]
const dark = '#4b3830'

type Front = {
  /** Middle and width of the windows which stand on all three floors. */
  windows?: Vec2[]
  dormers?: Vec2[]
  /** Middle of a staircase with a door and a tall window. */
  stair?: number
  pipes?: number[]
}

/** Door in a stone frame under the tall window of a staircase. */
function staircase(k: Kit, x: number) {
  const [low, high, half] = [3.45, 8.86, 0.5]
  for (const s of both) k.box(x + s * 0.63, (low + high) / 2, -0.06, 0.11, high - low, 0.18, maufeStone)
  k.box(x, high - 0.055, -0.057, 1.37, 0.11, 0.19, maufeStone)
  steelLight(k, x - 0.575, x + 0.575, low, high - 0.11, -0.12, 2, 15, 1)
  for (const s of both) block(k, x + s * 0.7 - 0.2, x + s * 0.7 + 0.2, -0.3, 0.06, -0.12, 2.6, maufeStone)
  block(k, x - 0.9, x + 0.9, -0.3, 0.06, 2.6, 3, maufeStone)
  block(k, x - 1, x + 1, -0.1, 0.28, 3, 3.12, maufeStone)
  panel(k, x - half, x + half, 0, 2.6, -0.3, steel)
  for (const s of both) {
    const u = x + (s * half) / 2
    steelLight(k, u - 0.23, u + 0.23, 0.36, 2.1, -0.27, 1, 5, s + 2)
    k.box(u, 0.2, -0.26, 0.44, 0.28, 0.05, '#3a2c22')
  }
  steelLight(k, x - half, x + half, 2.16, 2.57, -0.27, 3, 1, 3)
  k.box(x, 0, 0, 1.1, 0.1, 0.62, plinthStone)
}

function front(
  k: Kit,
  w: number,
  foot: number,
  slope: Slope,
  { windows = [], dormers = [], stair, pipes = [] }: Front
) {
  const list = windows.flatMap(([x, size]) =>
      rows.map(
        ([sill, head]): Casement => ({
          x,
          w: size,
          sill,
          head,
          lights: size > 2.5 ? wide : size > 1.6 ? [1, 1, 1] : [1],
        })
      )
    ),
    holes: Light[] = list.map(opening)
  if (stair !== undefined) holes.push(light(stair, 1.34, 3.45, 8.84, 0, 0), light(stair, 1.6, foot, 2.98, 0, 0))
  pierced(k, 0, w, foot, eave - 0.1, maufeBrick, holes)
  for (const o of list) casement(k, o)
  if (stair !== undefined) staircase(k, stair)
  const parts =
    stair === undefined
      ? [[0, w]]
      : [
          [0, stair - 0.9],
          [stair + 0.9, w],
        ]
  for (const [a, b] of parts) {
    k.box((a + b) / 2, 0.52, 0.02, b - a, 0.29, 0.07, plinthStone)
    k.box((a + b) / 2, (foot + 0.38) / 2, 0.01, b - a, 0.38 - foot, 0.05, maufeBrick)
  }
  brickCornice(k, 0, w, eave - 0.6)
  gutter(k, 0, w, eave + 0.02, slope.z + 0.08)
  k.box(w / 2, eave - 0.06, 0.11, w, 0.02, 0.22, dark)
  for (const x of pipes) lanternPipe(k, x, 0, 8.72)
  for (const [x, size] of dormers) copperDormer(k, x, size, 10.28, 11.72, slope)
}

/** Small robed figure on a bracket at the foot of the stack. */
function figure(k: Kit, x: number, y: number, z: number) {
  const tint = 'stone:#d9d0bd'
  prism(k, 8, x, z, y - 0.42, y, 0.05, 0.24, tint)
  k.box(x, y + 0.04, z, 0.5, 0.1, 0.46, tint)
  prism(k, 8, x, z, y + 0.09, y + 0.75, 0.19, 0.14, tint)
  k.box(x, y + 0.72, z, 0.42, 0.24, 0.22, tint)
  for (const s of both) k.box(x + s * 0.15, y + 0.5, z + 0.1, 0.09, 0.36, 0.14, tint, 0.5)
  k.ball(x, y + 0.98, z + 0.02, 0.11, 0.13, 0.12, tint)
  k.box(x, y + 0.52, z + 0.16, 0.16, 0.2, 0.05, 'stone:#c2b69f')
}

/** The gable beside the Lodge gate: hardly any openings, a stack and brick shoulders at the eaves. */
function gable(k: Kit, w: number, foot: number) {
  const small = [light(2.5, 0.95, 7.45, 8.75, 0, 0), light(7.7, 0.5, 7.2, 8.6, 0, 0)],
    m = w / 2,
    [l, r, out] = [4.25, 6.35, 0.36]
  pierced(
    k,
    0,
    w,
    foot,
    [
      [0, eave + 0.32],
      [m, crown + 0.42],
      [w, eave + 0.32],
    ],
    maufeBrick,
    small
  )
  for (const o of small) casement(k, { x: o.x, w: o.w + 0.03, sill: o.sill, head: o.spring, lights: [1] })
  k.box(m, 0.52, 0.02, w, 0.29, 0.07, plinthStone)
  k.box(m, (foot + 0.38) / 2, 0.01, w, 0.38 - foot, 0.05, maufeBrick)
  for (const s of both) {
    const x = s < 0 ? 0 : w
    rake(k, x, eave + 0.34, m, crown + 0.44, 0.09, -0.14, 0.44, 'stone:#8e897f')
    // The shoulder carries the end of the gutter.
    k.box(x + s * 0.13, 9.32, -0.2, 0.36, 1.3, 0.42, maufeBrick)
    for (const [i, y] of [8.62, 8.5, 8.38].entries())
      k.box(x + s * (0.09 - i * 0.045), y, -0.2, 0.36 - i * 0.02, 0.13, 0.4, maufeBrick)
    k.box(x + s * 0.13, 9.99, -0.2, 0.42, 0.08, 0.48, 'stone:#8e897f')
    // Back of the gable above the roof.
    const a: Point = [x, eave + 0.32, -0.34],
      b: Point = [m, eave + 0.32, -0.34],
      c: Point = [m, crown + 0.42, -0.34]
    if (s > 0) k.tri(a, b, c, maufeBrick)
    else k.tri(b, a, c, maufeBrick)
  }
  block(k, l, r, -1, out, 3.05, stackTop - 0.3, maufeBrick)
  for (const [i, y] of [2.92, 2.79, 2.66].entries())
    block(k, l + 0.02, r - 0.02, -0.1, out - 0.09 * (i + 1), y, y + 0.14, maufeBrick)
  block(k, l - 0.05, r + 0.05, -1.05, out + 0.05, stackTop - 0.3, stackTop - 0.2, maufeBrick)
  block(k, l - 0.1, r + 0.1, -1.1, out + 0.1, stackTop - 0.2, stackTop - 0.1, maufeBrick)
  splay(k, [l, r, -1, out], 0.13, stackTop - 0.1, stackTop, 'stone:#8e897f')
  block(k, l + 0.12, r - 0.12, -0.88, out - 0.12, stackTop - 0.05, stackTop + 0.01, '#3a3431')
  figure(k, r - 0.3, 3.15, out + 0.22)
}

export default {
  id: 'w158913904',
  name: "North Court West Wing, St John's College",
  partOf: 'w158913951',
  view: [-6.6, -571.6, -17.2, -562.6, 7],
  wall: maufeBrick,
  roof: maufeTile,
  eaves: eave,
  mass(k, site) {
    const p = site.points
    if (p.length !== 13) return false
    const foot = k.scope === 'building' ? -0.12 : -0.5
    // The court front turns once between its last two staircases, a little
    // outside the mapped corner, so that no window stands across a bend.
    const bend: Vec2 = [-16.92, -559.9],
      back: Vec2 = [-30.2, -551.1]
    const stations: [Vec2, Vec2][] = [
      [p[5], p[6]],
      [bend, p[7]],
      [p[3], p[8]],
      [p[2], back],
      [[-21.9, -546.8], p[9]],
      [p[1], p[11]],
      [p[0], p[12]],
    ]
    const middle = stations.map(([a, b]): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])
    /** Half of the range and its roof slope at one front. */
    const slope = (half: number): Slope => ({
      z: 0.26,
      y: eave + 0.06,
      rise: (crown - eave - 0.06) / (half + 0.26),
    })
    const side = (a: Vec2, b: Vec2, half: number, detail: Front) =>
      along(k, a, b, (w) => front(k, w, foot, slope(half), detail))

    // To North Court, from the inner corner to the gable.
    side(p[2], p[3], 5.5, { windows: [[1.9, 3.04]], dormers: [[1.75, 2.66]], pipes: [0.2] })
    side(p[3], bend, 5, { stair: 1.35, dormers: [[1.35, 1.5]], pipes: [3.3] })
    side(bend, p[5], 4.55, { windows: [[1.76, 3.04]], dormers: [[1.72, 3]] })
    along(k, p[5], p[6], (w) => gable(k, w, foot))
    // To the garden of the Lodge.
    side(p[6], p[7], 4.55, { windows: [[2.6, 2.38]], dormers: [[2.6, 2.32]] })
    side(p[7], p[8], 5, { windows: [[3.2, 3.04]], dormers: [[3.2, 2.66]], pipes: [6] })
    side(p[8], p[9], 5.5, {
      windows: [
        [2, 2.38],
        [4.8, 0.9],
        [7.6, 2.38],
      ],
      dormers: [
        [2, 2.32],
        [7.4, 2.32],
      ],
      pipes: [0.4],
    })
    // The map has a small step here. One face across it keeps the eaves closed.
    side(p[9], p[11], 5.5, {})
    side(p[11], p[12], 5.45, {
      windows: [
        [2.2, 2.38],
        [5.65, 3.04],
        [9.1, 2.38],
      ],
      dormers: [
        [2.2, 2.32],
        [5.65, 2.66],
        [9.1, 2.32],
      ],
      pipes: [0.4],
    })
    side(p[0], p[1], 5.45, {
      windows: [
        [2.2, 2.38],
        [9.1, 2.38],
      ],
      stair: 5.65,
      dormers: [
        [2.2, 2.32],
        [5.65, 1.5],
        [9.1, 2.32],
      ],
      pipes: [0.4],
    })
    // The north range of Chapel Court covers the first 9.3 m of this wall.
    along(k, p[1], p[2], (w) => {
      const free = w - 9.4,
        list = rows.map(([sill, head]): Casement => ({ x: w - 1.6, w: 1.7, sill, head, lights: [1, 1] }))
      pierced(k, 0, w, foot, eave - 0.1, maufeBrick, list.map(opening))
      for (const o of list) casement(k, o)
      k.at(9.4, 0, 0, 0, () => {
        k.box(free / 2, 0.52, 0.02, free, 0.29, 0.07, plinthStone)
        brickCornice(k, 0, free, eave - 0.6)
        gutter(k, 0, free, eave + 0.02, 0.34)
        k.box(free / 2, eave - 0.06, 0.1, free, 0.02, 0.22, dark)
      })
    })
    // Party wall, seen above lower neighbours.
    along(k, p[12], p[0], (w) =>
      pierced(
        k,
        0,
        w,
        foot,
        [
          [0, eave],
          [w / 2, crown - 0.1],
          [w, eave],
        ],
        maufeBrick
      )
    )

    // One ridge along the middle, with a slope on each side of every bend.
    const reach = 0.26,
      y = eave + 0.06
    const edge = (i: number, s: 0 | 1): Point => {
      const q = stations[i][s],
        m = middle[i],
        t = 1 + reach / Math.hypot(q[0] - m[0], q[1] - m[1])
      return [m[0] + (q[0] - m[0]) * t, y, m[1] + (q[1] - m[1]) * t]
    }
    const inset = (a: Point, b: Point, d: number): Point => {
      const t = d / Math.hypot(b[0] - a[0], b[2] - a[2])
      return [a[0] + (b[0] - a[0]) * t, a[1], a[2] + (b[2] - a[2]) * t]
    }
    for (let i = 1; i < stations.length; i++) {
      const top = (j: number): Point => [middle[j][0], crown, middle[j][1]]
      let [a, b, c, d] = [edge(i - 1, 0), edge(i, 0), top(i - 1), top(i)],
        [e, f] = [edge(i - 1, 1), edge(i, 1)]
      if (i === 1) [a, c, e] = [inset(a, b, 0.2), inset(c, d, 0.2), inset(e, f, 0.2)]
      pitch(k, b, a, c, d, maufeTile)
      pitch(k, e, f, d, c, maufeTile)
      k.at((c[0] + d[0]) / 2, crown + 0.02, (c[2] + d[2]) / 2, Math.atan2(c[2] - d[2], d[0] - c[0]), () =>
        k.box(0, 0, 0, Math.hypot(d[0] - c[0], d[2] - c[2]) + 0.1, 0.12, 0.24, '#5f5048')
      )
    }
    along(k, p[2], p[3], () => brickStack(k, 0.2, -5.4, 0.95, 1.9, crown, 17.3, slope(5.5)))
    along(k, p[11], p[12], () => brickStack(k, 7.6, -5.4, 0.95, 1.9, crown, 17.3, slope(5.45)))
    return true
  },
} satisfies BuildingDetail
