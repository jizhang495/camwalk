import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { terrain, type Kit } from '../kit'
import type { Axes } from './quaysidePlan'
import { downpipe } from './quaysideParts'
import { kerbs as placeKerbs, way as place } from './places/plans/brandonPlace'
import { kerbs as rowKerbs, row } from './places/plans/prospectRow'
import { backAt, type Edge } from './sturtonEdges'
import { along } from './wallFrame'
import { box, doors, eachWall, gabled, gutter, iron, slopes, walling, white, type Light } from './tramYardParts'

// Brandon Court, city council flats of the 1960s or 1970s in short stepped blocks
// round courts: buff-brown brick, low dark roofs with a deep plain verge, blank
// gables and pairs of small white windows almost flush with the brick.
// Description: Kite conservation area appraisal, 4.4.11. The estate is seen in
// https://www.geograph.org.uk/photo/710692 (2008), from the Prospect Row side.
export const brandonBrick = 'gault:#a3957c'
const roof = 'slates:#5f6166',
  verge = '#4c4a47',
  eaves = 5.35,
  ridge = 6.75
export const brandonEaves = eaves

/** A roof as left, near, right and far in the frame of the building, and the way its ridge runs. */
export type Block = [
  box: [number, number, number, number],
  run: 's' | 'd',
  /** Eaves and ridge where the block is not two storeys high. */
  high?: [eaves: number, ridge: number],
]
export type Elevation = {
  /** Height of the wall where it differs. A third pair of windows follows from 7 m. */
  high?: number
  /** Pairs of small windows on both floors, metres from the left. */
  pairs?: number[]
  /** Shared or private doors on the ground floor. */
  doors?: number[]
}

const small = (x: number, sill: number): Light => ({
  x,
  sill,
  w: 1.7,
  h: 1.12,
  leaves: 2,
  rails: [0.68],
  paint: white,
  deep: 0.035,
  rim: 0.05,
  ledge: 'brick:#77695a',
})

export function brandon(
  k: Kit,
  site: Feature,
  f: Axes,
  blocks: Block[],
  walls: Record<number, Elevation>,
  /** A lower link between two blocks, with one flat roof. */
  link?: [number, number, number, number],
  /** The drawn walls, where they differ from the map. */
  ring: Vec2[] = site.points
) {
  eachWall(k, site, ring, (w, i, base, ground) => {
    const { pairs = [], doors: ways = [], high = eaves } = walls[i] ?? {}
    const entry = (x: number): Light => ({
      x,
      sill: ground(x) + 0.04,
      w: 0.95,
      h: 2.1,
      deep: 0.08,
      fill: (kit, o) => doors(kit, o, { paint: 'enamel:#3d5a63', glass: 0.55, cols: 1, rows: 1 }),
    })
    walling(k, box(0, base, w, high), brandonBrick, [
      ...pairs.flatMap((x) => [
        ...(high > 7 ? [small(x, 6.2)] : []),
        ...(high > 4 ? [small(x, 3.6)] : []),
        ...(ways.some((d) => Math.abs(d - x) < 1.4) ? [] : [small(x, 0.95)]),
      ]),
      ...ways.map(entry),
    ])
    for (const x of ways) {
      k.box(x, ground(x) + 2.32, 0.4, 1.5, 0.12, 0.8, white)
      k.box(x, ground(x) + 2.4, 0.4, 1.56, 0.05, 0.86, '#55585a')
    }
    if (pairs.length > 1) downpipe(k, pairs[0] - 1.35, ground(w / 2), high - 0.2, iron, 0.07)
  })
  if (k.scope !== 'building')
    for (const [i, { doors: ways = [] }] of Object.entries(walls))
      for (const x of ways) doorPath(k, ring, +i, x)
  for (const [range, run, [low, top] = [eaves, ridge]] of blocks)
    gabled(k, f, range, run, low, top, { roof, brick: brandonBrick, verge, over: 0.32 })
  for (const [[l, near, r, far], run, [low] = [eaves]] of blocks) {
    const sides =
      run === 's'
        ? ([
            [
              [l, near],
              [r, near],
            ],
            [
              [r, far],
              [l, far],
            ],
          ] as const)
        : ([
            [
              [l, far],
              [l, near],
            ],
            [
              [r, near],
              [r, far],
            ],
          ] as const)
    for (const [a, b] of sides) {
      const [p, q] = [f.map([...a]), f.map([...b])]
      k.at(p[0], 0, p[1], Math.atan2(p[1] - q[1], q[0] - p[0]), () =>
        gutter(k, Math.hypot(q[0] - p[0], q[1] - p[1]), low - 0.12, 0.34, iron, 0.3)
      )
    }
  }
  if (link) {
    const [l, near, r, far] = link
    slopes(
      k,
      f,
      [
        [
          [l, near - 0.1, eaves - 0.02],
          [r, near - 0.1, eaves - 0.02],
          [r, far + 0.1, eaves - 0.02],
          [l, far + 0.1, eaves - 0.02],
        ],
      ],
      'matte:#75787a'
    )
  }
}

const streets = [
  { id: place, edges: placeKerbs[place] },
  { id: row, edges: rowKerbs[row] as Record<-1 | 1, Edge> },
].map(({ id, edges }) => ({ points: region.roads.find((f) => f.id === id)!.points, edges }))

/** Whether a pavement of Brandon Place or Prospect Row covers a point. */
function onPavement([x, z]: Vec2) {
  return streets.some(({ points, edges }) => {
    let start = 0
    return points.slice(1).some(([c, d], i) => {
      const [a, b] = points[i],
        run = Math.hypot(c - a, d - b),
        [u, v] = [(c - a) / run, (d - b) / run]
      const s = (x - a) * u + (z - b) * v,
        r = (z - b) * u - (x - a) * v,
        at = start + s
      start += run
      return s >= 0 && s <= run && Math.abs(r) < backAt(edges[r < 0 ? -1 : 1], at) - 0.03
    })
  })
}
/** Slabs from a door across the lawn to the pavement. Doors to the courts have none. */
function doorPath(k: Kit, ring: Vec2[], i: number, x: number) {
  const a = ring[i],
    b = ring[(i + 1) % ring.length],
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  const at = (s: number, out: number): Vec2 => [a[0] + u * s - v * out, a[1] + v * s + u * out]
  let far = 0.1
  while (far < 6 && !onPavement(at(x, far))) far += 0.05
  if (far >= 6 || far < 0.2) return
  // The last step rises to the back of the pavement.
  const stops: Vec2[] = [
    [-0.05, -0.012],
    [Math.max(0.1, far - 0.45), -0.012],
    [far + 0.05, 0.064],
  ]
  terrain(k, () =>
    stops.slice(1).forEach(([end, high], j) => {
      const [start, low] = stops[j]
      const [p, q, r, s] = [
        [x - 0.65, start, low],
        [x - 0.65, end, high],
        [x + 0.65, end, high],
        [x + 0.65, start, low],
      ].map(([m, out, y]): [number, number, number] => {
        const [px, pz] = at(m, out)
        return [px, y, pz]
      })
      k.tri(p, q, r, 'flags:#b9b3a6')
      k.tri(p, r, s, 'flags:#b9b3a6')
    })
  )
}

/** Brick above a lower roof, between two points of the frame. */
export function riser(k: Kit, f: Axes, a: Vec2, b: Vec2, from: number, to: number) {
  along(k, f.map(a), f.map(b), (w) => walling(k, box(0, from, w, to), brandonBrick))
}
/** A small flat roof with a dark edge, over stores and porches. */
export function flatRoof(k: Kit, f: Axes, [l, near, r, far]: [number, number, number, number], y: number) {
  slopes(
    k,
    f,
    [
      [
        [l, near, y],
        [r, near, y],
        [r, far, y],
        [l, far, y],
      ],
    ],
    'matte:#75787a'
  )
  for (const [a, b] of [
    [
      [l, near],
      [r, near],
    ],
    [
      [r, near],
      [r, far],
    ],
    [
      [r, far],
      [l, far],
    ],
    [
      [l, far],
      [l, near],
    ],
  ] as [Vec2, Vec2][])
    along(k, f.map(a), f.map(b), (w) => k.box(w / 2, y - 0.03, 0.03, w + 0.12, 0.2, 0.08, verge))
}
