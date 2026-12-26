import type { Vec2 } from '../../geo'
import type { PlacePlan } from './places'
import { gardenRow, plot, type Quad, type Yard } from './yardPlan'

// Street furniture round the Grafton Centre as plain data. The plans in places/plans keep it,
// graftonFittingsParts.ts draws it, and fittingSolids() closes the same pieces to walkers.
//
// The forms are read from photographs by N Chadwick and Hugh Venables on Geograph: the lamps with a
// wide shallow dish and the black bollards with a yellow band in 8142781 and 8142785 (22 July 2025),
// the iron bollards in 8142779 (same day), the guard rails in 4312538 (18 January 2015) and
// 7826241 (13 August 2024), the steel litter bins in 5941849 (12 October 2018).

export type Row = [a: Vec2, b: Vec2, count: number]
export type Fittings = {
  /** Steel post with a light under a wide dish. The third number is its height in metres. */
  lamps?: [x: number, z: number, tall?: number][]
  /** Black bollards with a yellow band. */
  posts?: Vec2[]
  /** Black iron bollards with a round head. */
  iron?: Vec2[]
  /** Guard rails with upright bars, as along East Road. */
  rails?: Vec2[][]
  /** Hoops for bicycles square to a line, and how many bicycles stand at each. */
  stands?: [a: Vec2, b: Vec2, count: number, pattern: number[]][]
  /** Square steel litter bins. */
  litter?: [x: number, z: number, yaw: number][]
  benches?: [x: number, z: number, yaw: number][]
  /** Large rubbish bins of the shops. */
  skips?: [x: number, z: number, yaw: number, tint: string][]
  /** Upright boards of a building site. */
  hoarding?: Vec2[]
}

/** Points at even distances from a to b, both included. */
export const row = (a: Vec2, b: Vec2, n: number): Vec2[] =>
  Array.from(
    { length: n },
    (_, i): Vec2 => [
      a[0] + ((b[0] - a[0]) * i) / Math.max(1, n - 1),
      a[1] + ((b[1] - a[1]) * i) / Math.max(1, n - 1),
    ]
  )

/** The ground under a row of stands with the bicycles in it. */
function rowPlot(a: Vec2, b: Vec2, wide: number): Quad {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
  return plot([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], yaw, d + 0.3, wide)
}

export function fittingSolids(f: Fittings): NonNullable<PlacePlan['solids']> {
  const at = (
    name: string,
    p: [number, number, ...unknown[]],
    i: number,
    w: number,
    d: number,
    h: number,
    yaw = 0
  ) => [name + '-' + i, plot([p[0], p[1]], yaw, w, d), h] as NonNullable<PlacePlan['solids']>[number]
  return [
    ...(f.lamps ?? []).map((p, i) => at('lamp', p, i, 0.2, 0.2, 3)),
    ...(f.posts ?? []).map((p, i) => at('post', p, i, 0.2, 0.2, 1)),
    ...(f.iron ?? []).map((p, i) => at('iron', p, i, 0.2, 0.2, 1)),
    ...(f.stands ?? []).map(([a, b], i): NonNullable<PlacePlan['solids']>[number] => [
      'stands-' + i,
      rowPlot(a, b, 0.9),
      0.8,
    ]),
    ...(f.litter ?? []).map((p, i) => at('litter', p, i, 0.62, 0.62, 1.2, p[2])),
    ...(f.benches ?? []).map((p, i) => at('bench', p, i, 1.9, 0.5, 0.5, p[2])),
    ...(f.skips ?? []).map((p, i) => at('skip', p, i, 1.36, 1, 1.35, p[2])),
  ]
}
export const fittingWalls = (f: Fittings): NonNullable<PlacePlan['walls']> => [
  ...(f.rails ?? []).map((line, i): NonNullable<PlacePlan['walls']>[number] => ['rail-' + i, line, 0.1, 1.1]),
  ...(f.hoarding ? [['hoarding', f.hoarding, 0.12, 2.3] as NonNullable<PlacePlan['walls']>[number]] : []),
]

/** Bushes at even distances along a line, in a fixed change of size and colour. */
export const bushes = (a: Vec2, b: Vec2, n: number, size = 0.8, seed = 0): [number, number, number, string][] =>
  row(a, b, n).map(([x, z], i) => [
    x,
    z,
    size * (0.8 + ((i * 7 + seed) % 5) * 0.11),
    greens[(i * 3 + seed) % greens.length],
  ])
const greens = ['#5d7f45', '#6f8a45', '#4f7038', '#7f9061', '#8c9a55', '#587a4c']

/**
 * Back gardens of a row which stands askew on the map. `origin` lies on the rear line of the first
 * house, `v` runs along the row and `u` out from it. The figures of gardenRow are metres along those.
 */
export function askew(origin: Vec2, v: Vec2, u: Vec2, garden: Parameters<typeof gardenRow>[0]): Yard {
  const at = ([x, z]: Vec2): Vec2 => [origin[0] + x * u[0] + z * v[0], origin[1] + x * u[1] + z * v[1]]
  const { paving, edges, shrubs } = gardenRow(garden)
  return {
    paving: paving?.map((area) => ({ ...area, ring: area.ring.map(at) })),
    edges: edges?.map((edge) => ({ ...edge, line: edge.line.map(at) })),
    shrubs: shrubs?.map(([x, z, size, tint]) => [...at([x, z]), size, tint]),
  }
}

/** Bushes of a yard large enough to stop a walker. */
export const shrubSolids = ({ shrubs = [] }: Yard): NonNullable<PlacePlan['solids']> =>
  shrubs
    .filter(([, , size]) => size >= 0.9)
    .map(([x, z, size], i) => ['shrub-' + i, plot([x, z], 0, 0.9 * size, 0.9 * size), 0.95 * size])
/** The loose ends of the planted edges of a yard, which reach a little beyond their line. */
export const leafEnds = ({ edges = [] }: Yard): NonNullable<PlacePlan['walls']> =>
  edges.flatMap(({ kind, line, height, depth = 1 }, i) =>
    kind !== 'leaves'
      ? []
      : [line, line.slice().reverse()].map(([a, b], j): NonNullable<PlacePlan['walls']>[number] => {
          const l = Math.hypot(a[0] - b[0], a[1] - b[1]) / (0.45 * depth)
          const tip: Vec2 = [a[0] + (a[0] - b[0]) / l, a[1] + (a[1] - b[1]) / l]
          return [`tip-${i}-${j}`, [a, tip], 0.76 * depth, height]
        })
  )
