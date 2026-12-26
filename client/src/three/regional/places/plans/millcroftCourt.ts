import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, type Quad, type Yard } from '../../yardPlan'

// The ground of Millcroft Court and what grows on it. The hedges along the drive, the
// trees and the parked cars before the west arm are read from the Environment Agency
// 1 m height survey of 11 December 2019. Bare crowns read about 0.8 m too low there,
// and the heights allow for that.
// Estimates: what the ground is paved with, the kinds of the plants, the benches and
// which bays are taken. No photograph shows more than the mouth of the drive:
// https://www.geograph.org.uk/photo/707342 (28 February 2008).

const drive: Vec2[] = [
  [1947.5, 743.4],
  [1925.9, 794.1],
]
/** Metres along the drive from Mill Road, and to its right, which is the west side. */
const on = (s: number, r: number) => offset(drive, s, r)
/** Metres along the front of the west arm from the inner corner, and away from it. */
const [[x0, z0], [x1, z1]]: Vec2[] = [
  [1943.1, 813.7],
  [1916.7, 802.1],
]
const long = Math.hypot(x1 - x0, z1 - z0),
  [dx, dz] = [(x1 - x0) / long, (z1 - z0) / long]
const front = (u: number, out: number): Vec2 => [x0 + dx * u - dz * out, z0 + dz * u + dx * out]

const tarmac = 'asphalt:#a5a29d',
  slabs = 'flags:#b5b0a6',
  hedge = '#4d6b3a'

export const yard: Yard = {
  paving: [
    // Cars stand between the drive and a path along the front.
    { ring: [front(1.3, 2.5), front(27.4, 2.5), front(27.4, 9), front(1.3, 9)], finish: tarmac },
    { ring: [front(0.1, 0), front(28.8, 0), front(28.8, 1.5), front(0.1, 1.5)], finish: slabs },
    { ring: [front(7.3, 1.5), front(8.7, 1.5), front(8.7, 2.5), front(7.3, 2.5)], finish: slabs },
    { ring: [front(20.1, 1.5), front(21.5, 1.5), front(21.5, 2.5), front(20.1, 2.5)], finish: slabs },
    // Path along the north arm to its two doors.
    { ring: [front(-0.1, 1.5), front(1.3, 1.5), front(1.3, 22.2), front(-0.1, 22.2)], finish: slabs },
    // Before the garage.
    {
      ring: [
        [1934, 781.4],
        [1941.8, 783.7],
        [1940.7, 787],
        [1932.6, 784.9],
      ],
      finish: tarmac,
    },
  ],
  edges: [
    { kind: 'hedge', line: [on(16.4, 5), on(35, 5), on(53.6, 5)], height: 1.55, tint: hedge, depth: 0.8 },
    { kind: 'leaves', line: [on(37, -5.4), on(21, -5.4)], height: 2.1, tint: hedge, depth: 0.9 },
    // West side of the lawn behind the shed and Hope Street.
    {
      kind: 'leaves',
      line: [
        [1909.9, 818.8],
        [1907.4, 825.6],
      ],
      height: 2.2,
      tint: '#5a7040',
    },
    {
      kind: 'leaves',
      line: [
        [1907.6, 831.6],
        [1906.2, 835.6],
      ],
      height: 2,
      tint: '#5a7040',
    },
    // Towards the gardens of Romsey Terrace.
    {
      kind: 'leaves',
      line: [
        [1963.6, 840.8],
        [1968.3, 827.4],
        [1971.6, 816],
        [1975.6, 804.2],
      ],
      height: 2.3,
      tint: '#56703f',
    },
  ],
  shrubs: [
    [1948.6, 770.4, 1.5, '#6f8a45'],
    [1966.7, 795.6, 1.7, '#5d7f45'],
    [1969.6, 797.4, 1.5, '#7f9061'],
    [...front(3.6, 2), 0.7, '#6f8a45'],
    [...front(5.6, 2), 0.6, '#b5788c'],
    [...front(11.2, 2), 0.65, '#5d7f45'],
    [...front(14.2, 2), 0.75, '#4f7038'],
    [...front(17.4, 2), 0.6, '#8c9a55'],
    [...front(24.4, 2), 0.7, '#5d7f45'],
    [1941.5, 830.5, 0.9, '#5d7f45'],
    [1935.6, 834.6, 0.8, '#8c9a55'],
    [1929.5, 827.3, 0.8, '#6f8a45'],
    [1920.4, 823.4, 0.9, '#4f7038'],
  ],
  cars: [
    parked(front(5.1, 4.85), front(5.1, 0), 3, 0.96),
    parked(front(10.6, 4.85), front(10.6, 0), 0, 1),
    parked(front(13.3, 4.85), front(13.3, 12), 5, 0.94),
    parked(front(18.7, 4.85), front(18.7, 0), 2, 0.96),
    parked(front(24.3, 4.85), front(24.3, 12), 4, 1),
  ],
}
/** Timber benches on the south lawn, facing south. */
export const benches: [at: Vec2, yaw: number][] = [
  [[1926.2, 826.6], -0.42],
  [[1935.4, 845.9], -0.42],
]
const plan = guards(yard)
/** Solid cores of the larger shrubs, and of the leaves that hang over both ends of a hedge. */
export function thick({ shrubs = [], edges = [] }: Yard): [string, Quad, number][] {
  const ends = edges.flatMap(({ kind, line, height, depth = 1 }) => {
    if (kind !== 'leaves') return []
    const n = line.length - 1
    return [
      [line[0], line[1]],
      [line[n], line[n - 1]],
    ].map(([[x, z], [u, v]]): [string, Quad, number] => {
      const d = Math.hypot(x - u, z - v),
        [i, j] = [(x - u) / d, (z - v) / d]
      return ['leaves', plot([x + 0.3 * i, z + 0.3 * j], Math.atan2(i, j), depth * 0.7, 0.8), height]
    })
  })
  const cores = shrubs
    .filter(([, , size]) => size >= 0.9)
    .map(([x, z, size]): [string, Quad, number] => ['shrub', plot([x, z], 0, size * 0.8, size * 0.8), size])
  return [...ends, ...cores].map(([name, ring, high], i) => [name + '-core-' + i, ring, high])
}

export default {
  bounds: [1904, 755, 1978, 847],
  trees: [
    // The one large tree of the court.
    [1952.6, 786, 12.3, 10.5],
    [1952.2, 772.6, 7, 3.4],
    [1978.4, 823.6, 4.8, 4.2],
    [1970.2, 821.8, 4.3, 3.6],
    // Behind 23 Hope Street, and a slim pair on the lawn.
    [1898.4, 816.8, 11.5, 6.2],
    [1909.4, 828.7, 13.6, 4.6],
  ],
  walls: plan.walls,
  solids: [
    ...plan.solids,
    ...thick(yard),
    ...benches.map(([at, yaw], i): [string, Quad, number] => ['bench-' + i, plot(at, yaw, 1.7, 0.5), 0.8]),
  ],
} satisfies PlacePlan
