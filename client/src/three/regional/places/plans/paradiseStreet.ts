import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame, type Edge } from '../../sturtonEdges'
import { guards, plot, post, type Yard } from '../../yardPlan'

// Paradise Street from City Road to Adam and Eve Street, the delivery yard behind the shops of Burleigh
// Street and the garden of Paradise Court.
//
// Seen, on https://www.geograph.org.uk/photo/ : 7638884 (28 October 2023) tarmac up to the car ports of 20 to 27,
// the tree and the name plate at the east end, the lamp; 7783945 (28 May 2024) cars before 33 to 36 and yellow
// lines opposite, with planting behind that pavement; 4469433 (21 March 2015) the bay before Guthrie Court.
// The Grafton daylight report of July 2023 shows 80 to 86 with cars and bins under the bays, the pole, and the
// concrete drive beside them.
// Measured in the Environment Agency survey of 11 December 2019: low walls and leaves on both sides of the
// service road, the low planting behind the north pavement and the bushes in the garden.
// Estimates: kerbs to about 0.3 m, finishes of the yard, kinds of plants, single cars and bins.
export const street = 'w3986836'
const line: Vec2[] = [
  [936.2, -212.1],
  [1056.7, -157.9],
  [1061.6, -153.8],
  [1064.4, -148],
]
export const on = wayFrame(line)
const at = (s: number, r: number) => on(s, r).at

type Side = -1 | 1
export const kerbs: Record<Side, Edge> = {
  [-1]: [
    [0, 2.9, 4.5],
    [3.6, 2.9, 5.24],
    [34, 3, 6.02],
    [34.4, 3, 4.5],
    [114.2, 3.2, 4.7],
    [114.6, 3.2, 6.2],
    [131.4, 3.2, 6.2],
    [138.5, 2.95, 5.6],
    [144.9, 2.95, 4.43],
  ],
  1: [
    [0, 3.05, 4.84],
    [3.9, 3.05, 4.82],
    [11.4, 2.78, 4.2],
    [22, 2.6, 4],
    [22.8, 2.8, 4.5],
    [34.8, 2.58, 4.3],
    [44, 2.48, 4.15],
    [48.4, 2.55, 4.08],
    [49, 2.55, 3.9],
    [59.8, 2.42, 3.8],
    [92.2, 2.45, 3.86],
    [92.5, 2.45, 5.88],
    [133.1, 2.45, 5.88],
    [134.2, 2.6, 4.3],
    [144.9, 2.95, 4.43],
  ],
}
export const mouths: Record<Side, Vec2[]> = {
  [-1]: [
    [0, 2.8],
    [141.4, 144.9],
  ],
  1: [
    [0, 2.4],
    [141.4, 144.9],
  ],
}
/** The service road and the yard on the north side, the car ports on both. */
export const drives: Record<Side, Vec2[]> = {
  [-1]: [
    [41.2, 47.4],
    [60, 66.4],
    [106.4, 129.4],
  ],
  1: [
    [35.6, 39.2],
    [94, 100.2],
    [103, 110.2],
    [113, 120.2],
    [123, 129.1],
  ],
}
export const yellow: [side: Side, from: number, to: number][] = [
  [-1, 3.4, 131],
  [1, 3, 24],
  [1, 66.4, 71.6],
  [1, 91.8, 132],
]
export const bays: [side: Side, from: number, to: number][] = [
  [1, 26.6, 34.6],
  [1, 40.6, 65.8],
  [1, 72.4, 91],
]

/** Metres along the front of 20 to 27, or of 80 to 86, from its left end, and metres behind it. */
const front = (a: Vec2, b: Vec2) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return { at: (s: number, d: number): Vec2 => [a[0] + s * u + d * v, a[1] + s * v - d * u], out: Math.atan2(-v, u) }
}
const mews = front([1053.8, -152.7], [1018, -168.9]),
  metal = front([1051.3, -168.3], [1054.1, -165.8])
const under = (f: ReturnType<typeof front>, s: number, d: number, paint: number, nose: 1 | -1) => ({
  at: f.at(s, d),
  yaw: f.out + (nose < 0 ? Math.PI : 0),
  paint,
  scale: 0.93,
})

const tarmac = 'asphalt:#b1aba1'
export const yard: Yard = {
  paving: [
    { ring: [at(41, -4.4), at(106.4, -4.6), [1034.5, -181.5], [1033.5, -180.7], [1037, -186.2], [1035.9, -193.8], [1034.4, -191.9], [1030.8, -195.3], [1041.8, -206.5], [1038.3, -210.1], [1031.1, -203], [1019.1, -215.3], [1012.4, -208.6], [1009.2, -212.2], [1007, -212], [984.5, -232.9], [979.8, -229], [978.6, -224], [976.4, -218], [976.2, -207]], finish: tarmac }, // prettier-ignore
    // Concrete drive beside 80 to 86
    { ring: [at(106.4, -4.6), at(114.6, -4.6), [1043.8, -171.7], [1050.6, -179.4], [1048.5, -181.6], [1043.7, -176.4], [1033.5, -180.7]], finish: 'asphalt:#cbbba5' }, // prettier-ignore
    // From the pavement to the piers of 80 to 86
    { ring: [at(114.4, -4.4), at(131.4, -4.4), [1058.8, -164.2], [1056.7, -164.7], [1054.5, -166.6], [1051.3, -168.6], [1047.3, -169.8], [1043.9, -171.7]], finish: tarmac, y: -0.02 }, // prettier-ignore
    // Garden path of Paradise Court along its back door
    { ring: [[970.1, -203.7], [971.3, -203.2], [974.3, -212.6], [956.6, -220], [964.9, -241.4], [963.7, -241.9], [954.8, -220.3], [973, -212.6]], finish: 'flags:#bdb7aa' }, // prettier-ignore
  ],
  edges: [
    // The service road runs down between a wall with leaves and a low parapet.
    { kind: 'wall', line: [[975.5, -201.4], [975.9, -207], [975.6, -213.4], [976, -218], [977.7, -223.4], [979, -228.6]], height: 1.15, tint: 'gault:#a58f69', coping: 'stone:#b8ae9c' }, // prettier-ignore
    { kind: 'leaves', line: [[975.2, -215.4], [975.6, -219], [977.1, -223.8], [977.9, -226.8]], height: 2.4, depth: 1.1, tint: '#4d6b3a' }, // prettier-ignore
    { kind: 'wall', line: [[981.9, -199.2], [981.6, -204.5], [982.1, -211.4], [983.3, -218.2], [984.6, -222.6]], height: 0.85, tint: 'gault:#a58f69', coping: 'stone:#b8ae9c' }, // prettier-ignore
    // Low planting behind the pavement
    { kind: 'leaves', line: [at(48.8, -5.5), at(59, -5.5)], height: 0.95, depth: 1.5, tint: '#5d7845' },
    { kind: 'leaves', line: [at(68.6, -5.8), at(79, -5.8)], height: 0.85, depth: 1.6, tint: '#6b7d4c' },
    { kind: 'leaves', line: [at(85, -5.6), at(92.6, -5.6)], height: 0.95, depth: 1.5, tint: '#56713f' },
    // Garden of Paradise Court
    { kind: 'hedge', line: [at(36.4, -4.95), at(40.4, -4.95)], height: 1.2, depth: 0.8, tint: '#50713c' },
  ],
  shrubs: [
    [971.6, -233.6, 2.9, '#4c6b38'],
    [969.4, -236.2, 2.2, '#5f7d47'],
    [974.6, -228.8, 1.8, '#3f5f35'],
    [967.6, -221.4, 2, '#567642'],
    [970, -223, 1.5, '#6c8548'],
    [966, -226.6, 1.2, '#4c6b38'],
    [972.2, -217.6, 1.3, '#5f7d47'],
    [1054.9, -150.9, 1.3, '#3f5a36'],
  ],
  cars: [
    under(mews, 12.65, 2.45, 1, 1),
    under(mews, 17.35, 2.45, 3, 1),
    under(mews, 27.35, 2.45, 0, -1),
    under(mews, 32.6, 2.45, 2, 1),
    under(metal, -5.82, 0.95, 3, 1),
    under(metal, 5.1, 1, 0, -1),
    { at: [1040.2, -174.9], yaw: 2.72, paint: 2, scale: 1.06 },
  ],
  bins: [
    ...[0.5, 1.15, 2.4].map((s, i): [number, number, number, string] => [...metal.at(s, 0.9), metal.out + Math.PI / 2, ['#274a86', '#2b2d2f', '#274a86'][i]]),
    ...[0.75, 1.42].map((s): [number, number, number, string] => [...mews.at(s, -0.55), mews.out, '#274a86']),
  ],
}
export const lamps = [[98.6, -3.36], [24, -4.15]].map(([s, r]) => ({ at: at(s, r), yaw: Math.atan2(-on(s, 0).along[1], on(s, 0).along[0]) }))
export const pole = at(125.4, -4.9)
export const nameplate = { at: at(134.6, 4.75), yaw: 2.55, text: 'PARADISE STREET', wide: 1.3 }
/** At the east end of 20 to 27. Its height and kind are estimates. */
export const tree: [x: number, z: number, height: number, crown: number] = [1055.4, -148, 12, 8.6]

export default {
  bounds: [933, -243, 1069, -145],
  ways: [street],
  kerbs: { [street]: kerbs },
  trees: [tree, [968.6, -229.8, 7.5, 5.2]],
  walls: guards(yard).walls,
  solids: [
    ...guards(yard).solids,
    ...yard
      .shrubs!.filter(([, , size]) => size > 0.9)
      .map(([x, z, size], i): [string, ReturnType<typeof post>, number] => ['shrub-' + i, post([x, z], size * 0.75), size]),
    ['nameplate', plot(nameplate.at, nameplate.yaw, nameplate.wide, 0.16), 0.75],
    ...lamps.map((p, i): [string, ReturnType<typeof post>, number] => ['lamp-' + i, post(p.at, 0.18), 6]),
    ['pole', post(pole, 0.26), 8],
  ],
} satisfies PlacePlan
