import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Montreal Square: a narrow concrete roadway round a kerbed green, and the paved forecourt of 8 to 11
// Montreal Road behind it. ../montrealSquare.ts draws them and names the photographs.
//
// Trees stand where the 1 m height survey of 11 December 2019 has a crown. Bare branches read too low in
// winter, so their heights are 1 m more. The maple on the green and the kinds apart from the
// pines are read from photographs of October 2023, its place is an estimate.

/** The mapped line of the roadway, from Montreal Road round the west end to the path to Marmora Road. */
export const axis: Vec2[] = [
  [2492.8, 937.2],
  [2443.7, 926.1],
  [2441.4, 926.4],
  [2439.1, 927.5],
  [2436.7, 930.3],
  [2435.3, 933.3],
  [2434.7, 937],
  [2435.4, 940.3],
  [2437.6, 943.1],
  [2442.3, 945.9],
  [2482.8, 954.7],
]
/** Half the width of the roadway. Cars fill nearly half of it in the photographs. */
export const half = 1.95
/** The line moved to the left. The green lies on that side. */
export function beside(o: number): Vec2[] {
  const way = axis.slice(1).map(([x, z], i): Vec2 => {
    const [u, v] = axis[i],
      d = Math.hypot(x - u, z - v)
    return [(x - u) / d, (z - v) / d]
  })
  return axis.map(([x, z], i) => {
    const a = way[Math.max(0, i - 1)],
      b = way[Math.min(way.length - 1, i)]
    const s = o / (1 + a[0] * b[0] + a[1] * b[1])
    return [x + (a[1] + b[1]) * s, z - (a[0] + b[0]) * s]
  })
}
const inner = beside(half + 0.13)
/** Point on the way from a to b, in metres from a. */
const from = (a: Vec2, b: Vec2, s: number): Vec2 => {
  const t = s / Math.hypot(b[0] - a[0], b[1] - a[1])
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}
/** Kerb of the green: its long sides start and end short of the footway at the corner of Montreal Road. */
export const kerb: Vec2[] = [
  from(inner[0], inner[1], 7),
  ...inner.slice(1, -1),
  from(inner[inner.length - 1], inner[inner.length - 2], 3.8),
]
/** Its east end is rounded, without a kerb. */
export const green: Vec2[] = [...kerb, [2481.6, 948.2], [2485.2, 942.2], [2486.4, 938.6]]

/** Bench, on the north side of the green facing the south side. */
export const bench: [at: Vec2, yaw: number] = [[2455.4, 933.4], 0.22]
/** Evergreen bushes at the east end: middle, size and shade. */
export const bushes: [at: Vec2, size: number, tint: string][] = [
  [[2483.9, 940.8], 2.5, '#4c6b38'],
  [[2482.6, 943.6], 1.7, '#6d8a4c'],
  [[2485, 939.2], 1.6, '#5d7f45'],
]
/** Lamp before the hedge of 2, seen in 2023. */
export const lamp: Vec2 = [2474.35, 930.65]
export const drive: Vec2[] = [
  [2456.3, 895.9],
  [2458.3, 887.4],
  [2458.7, 885.2],
  [2459.2, 882.4],
  [2460.8, 875.4],
  [2462.4, 868.9],
  [2461.3, 868.6],
  [2455.2, 894.9],
]

const square = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
const along =
  ([x, z]: Vec2, yaw: number) =>
  (u: number, v: number): Vec2 => [
    x + u * Math.cos(yaw) + v * Math.sin(yaw),
    z - u * Math.sin(yaw) + v * Math.cos(yaw),
  ]
const seat = along(...bench)

export default {
  bounds: [2432, 868, 2494, 957],
  ways: ['w132851734'],
  unraised: ['w132851734'],
  kerbs: {
    w132851734: {
      [-1]: [
        [0, half, half],
        [130, half, half],
      ],
      1: [
        [0, half, half],
        [130, half, half],
      ],
    },
  },
  trees: [
    // The green
    [2439.8, 939.9, 10.6, 6.2, 'Pinus'],
    [2443, 941.9, 11.3, 6.4, 'Pinus'],
    [2446.6, 934.6, 8.2, 6.2, 'Acer'],
    [2478.2, 937.6, 4.2, 2.4],
    [2466.6, 935, 3.2, 1.8, 'Betula'],
    // Gardens between the square and the houses on Mill Road
    [2425.5, 898.5, 17, 10.5],
    [2433.5, 889, 14.4, 6.4],
    [2473, 873, 11.6, 7],
    [2476.6, 868, 9.9, 4],
    [2433.5, 858.5, 7.9, 5.5],
    [2425.3, 861.4, 15, 7.5],
    [2436, 865, 13.5, 4],
    [2477.5, 914.6, 9.8, 5],
    [2480.8, 918.3, 7.6, 3.2],
    // Behind the east side of Montreal Road and Brookfields
    [2536.5, 912, 8.7, 5],
    [2547.5, 886, 7.4, 3.6],
    [2549.5, 897, 6.9, 4],
    [2547.5, 924, 6.6, 3.8],
    [2550.5, 927.5, 6, 3.4],
  ],
  solids: [
    ['lamp', square(lamp, 0.1), 5],
    ['bench', [seat(-0.8, -0.28), seat(0.8, -0.28), seat(0.8, 0.28), seat(-0.8, 0.28)], 0.45],
    ...bushes.map(([at, size], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'bush-' + i,
      square(at, size * 0.4),
      1.2,
    ]),
  ],
} satisfies PlacePlan
