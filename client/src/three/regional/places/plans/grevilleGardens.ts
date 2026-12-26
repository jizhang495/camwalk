import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { gardenRow, guards, merge, type Shed, type Yard } from '../../yardPlan'

// The back gardens of 1 to 43 and 2 to 32 Greville Road, 158 feet deep in the plan
// of 1935. Positions are metres along the middle of the street from its bend before
// No 43, and to its right, which is the south side.
//
// Measured on the Environment Agency 1 m height survey of 11 December 2019: the
// lines of most fences, the sheds and the rooms behind the houses.
// Estimates: terraces, paths, beds, shrubs, and the make and height of the fences.
// The fences across the ends of the gardens are in grevilleRoad.ts.
const start: Vec2 = [1843.4, 929.9]
const [dx, dz] = [0.98116, 0.19319]
const on = ([u, v]: Vec2): Vec2 => [start[0] + u * dx - v * dz, start[1] + u * dz + v * dx]

const north = gardenRow({
  parties: [
    40.4, 47.7, 55.1, 62.5, 70, 77.35, 84.1, 91.1, 97, 102.8, 110.2, 117.45, 124.7, 132.2, 139.6, 147.2, 154.6,
  ],
  rears: [
    -21.6, -19.5, -20.6, -21.3, -22.5, -22.4, -22.4, -18.9, -22.4, -21.9, -23.4, -19.2, -22.4, -23.2, -19.9,
    -22.6,
  ],
  foot: -49.7,
  turned: true,
  seed: 4,
})
const south = gardenRow({
  parties: [
    -8.2, -1.2, 6.9, 14.7, 22.5, 30.4, 38.2, 45.8, 53.7, 61.4, 68.9, 76.5, 83.9, 91.3, 99.1, 106.9, 114.2,
    121.7, 128.6, 136.2, 144.1, 153.6,
  ],
  rears: [
    23, 27.2, 22.5, 23.4, 20.7, 25.6, 21.4, 20.4, 21.2, 21.1, 21.2, 22.3, 21.4, 20.7, 21.7, 20.2, 22, 21.8,
    21.3, 20, 19.9,
  ],
  foot: [...Array<number>(14).fill(49.7), 49.5, 49.3, 49.1, 48.8, 48.6, 48.4, 48.1],
  turned: true,
  seed: 9,
})
/** Middle, size and height of each shed. Their doors look back to the houses. */
const sheds: [u: number, v: number, wide: number, deep: number, eaves: number, ridge: number][] = [
  [129.6, -47.6, 3.4, 2.6, 1.95, 2.4],
  [136.6, -47.6, 3.6, 2.6, 1.95, 2.45],
  [58.2, -46.2, 2.4, 3.2, 2, 2.6],
  [138, -32.4, 1.5, 3.4, 1.9, 2.3],
  [36, 28.6, 2.4, 4, 2.3, 2.9],
  [2.2, 45.6, 5.6, 4.6, 2.2, 2.7],
  [73.4, 47.2, 3, 3.6, 2.2, 2.7],
  [19.4, 47.7, 3.6, 2, 2, 2.5],
  [96.8, 47.9, 3, 1.8, 2, 2.4],
  [66.6, 47.8, 2.4, 1.8, 2, 2.5],
  [149.4, 46.4, 3.4, 2.6, 2.3, 2.7],
  [120, 47.6, 2.6, 1.9, 1.8, 2.1],
]
const timber = ['#7d6a52', '#86745a', '#6b5b48', '#8b8069']
const turn = Math.atan2(-dz, dx)

const local = merge(north, south)
export const yard: Yard = {
  paving: local.paving!.map((area) => ({ ...area, ring: area.ring.map(on) })),
  edges: local.edges!.map((edge) => ({ ...edge, line: edge.line.map(on) })),
  sheds: sheds.map(
    ([u, v, w, d, eaves, ridge], i): Shed => ({
      at: on([u, v]),
      yaw: turn + (v > 0 ? Math.PI : 0),
      size: [w, d, eaves, ridge],
      walls: 'matte:' + timber[i % timber.length],
      roof: 'matte:#5b5650',
    })
  ),
  // Every other plant is enough here. Nobody comes closer than the street.
  shrubs: local
    .shrubs!.filter(
      ([u, v], i) =>
        i % 2 === 0 &&
        !sheds.some(([s, t, w, d]) => Math.abs(u - s) < w / 2 + 0.6 && Math.abs(v - t) < d / 2 + 0.6)
    )
    .map(([u, v, size, tint]) => [...on([u, v]), size, tint]),
}
export default {
  bounds: [1824, 886, 2006, 1009],
  // Crowns of the height survey of 11 December 2019. Bare twigs read about 0.8 m too low, and the
  // heights allow for that.
  trees: [
    [1827.8, 975.2, 10.8, 5.4],
    [1829.6, 967.6, 5.3, 4],
    [1852.8, 970.2, 5.2, 3.6],
    [1877.6, 983.4, 5, 3.8],
    [1923.4, 991.8, 11, 7.6],
    [1936, 1000.6, 7.2, 4.8],
    [1960, 925.2, 7.5, 5.8],
    [1968.2, 993.4, 7.2, 5],
  ],
  ...guards(yard),
} satisfies PlacePlan
