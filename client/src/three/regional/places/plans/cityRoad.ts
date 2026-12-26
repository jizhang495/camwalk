import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame, type Edge } from '../../sturtonEdges'
import { guards, plot, post, type Yard } from '../../yardPlan'

// City Road from John Street to Fitzroy Street, with the closed piece between Grafton Street and
// Paradise Street and the forecourt of the Eden Centre.
//
// Fronts are mapped. The kerbs follow from them and from the width of the pavements in these photographs:
//   https://www.geograph.org.uk/photo/7910403 (28 October 2024), tree, bollards, bays on the west side
//   https://www.geograph.org.uk/photo/3165696 (2012), brick paving with a row of setts, black posts
//   https://www.geograph.org.uk/photo/7773541 and /7773542 (14 May 2024), lamp, bed and name plate at
//     Paradise Street, telegraph pole, black boards and the large tree before the Eden Centre
//   https://www.geograph.org.uk/photo/4363314 (9 February 2015), pole before the cycle shop
// Estimates: kerbs to about 0.3 m, single cars, the length of the brick paving and the paving behind the boards.
export const south = 'w3986844',
  north = 'w3986846',
  closed = 'w3986845'
const lines: Record<string, Vec2[]> = {
  [south]: [
    [900.8, -127.4],
    [919.1, -169.9],
    [926, -187],
  ],
  [closed]: [
    [926, -187],
    [931.3, -199],
  ],
  [north]: [
    [931.3, -199],
    [936.2, -212.1],
    [945.9, -241.1],
    [953.2, -269],
    [956.7, -284.1],
  ],
}
export const on = Object.fromEntries(Object.entries(lines).map(([id, line]) => [id, wayFrame(line)]))

type Side = -1 | 1
type Sides<T> = Record<Side, T>
export const kerbs: Record<string, Sides<Edge>> = {
  [south]: {
    [-1]: [
      [0, 2.82, 4.24],
      [46.3, 4.08, 5.52],
      [64.7, 4.16, 5.6],
    ],
    1: [
      [0, 2.55, 3.88],
      [2.2, 2.5, 3.84],
      [41, 2.14, 3.5],
      [47.6, 2.02, 3.36],
      [64.7, 2.12, 3.54],
    ],
  },
  [north]: {
    [-1]: [
      [0, 4.5, 6.08],
      [14, 4.42, 5.95],
      [28.2, 3.92, 5.42],
      [38.4, 2.8, 4.2],
      [44.7, 2.98, 4.44],
      [73.4, 2.5, 3.92],
      [77.4, 2.35, 3.8],
      [88.8, 2.9, 4.5],
    ],
    1: [
      [0, 1.94, 3.32],
      [10.6, 2.22, 3.66],
      [17, 2.6, 4.34],
      [30, 3.2, 5.3],
      [44.7, 4.05, 6.3],
      [51.4, 4.2, 6.9],
      [58.6, 3.5, 5.12],
      [69.4, 3, 4.72],
      [77.6, 2.5, 4.1],
      [88.8, 2.2, 3.62],
    ],
  },
}
/** John Street, Grafton Street and Paradise Street come in from the east. */
export const mouths: Record<string, Sides<Vec2[]>> = {
  [south]: { [-1]: [], 1: [[0, 3], [42.5, 47]] },
  [north]: { [-1]: [], 1: [[11.1, 16.9]] },
}
export const yellow: Record<string, [side: Side, from: number, to: number][]> = {
  [south]: [
    [1, 4, 42],
    [1, 47.4, 64.4],
    [-1, 0.4, 5],
  ],
  [north]: [
    [1, 6.4, 10.8],
    [1, 17.2, 76],
    [-1, 9, 19.5],
    [-1, 29.5, 45],
    [-1, 71, 88],
  ],
}
export const bays: Record<string, [side: Side, from: number, to: number][]> = {
  [south]: [[-1, 6, 63]],
  [north]: [
    [-1, 0.6, 8.6],
    [-1, 20, 29],
    [-1, 46, 70],
    [1, 0.6, 5.8],
  ],
}

/** The closed piece: distance along it, then the kerbs and fronts on the left and right. */
const edge = (d: number): [number, number, number, number] => {
  const t = d / 13.1
  return [-5.62 - 0.46 * t, -4.16 - 0.34 * t, 2.12 - 0.18 * t, 3.54 - 0.22 * t]
}
const across = (d: number, i: number) => on[closed](d, edge(d)[i]).at
const strip = (a: number, b: number, i: number, j: number): Vec2[] => [across(a, i), across(b, i), across(b, j), across(a, j)]
const piece = (a: number, b: number): Vec2[] => [on[closed](a, edge(a)[1]).at, on[closed](b, edge(b)[1]).at, on[closed](b, edge(b)[2]).at, on[closed](a, edge(a)[2]).at]
export const closure = {
  tarmac: [piece(-0.3, 2.2), piece(10.4, 13.4)],
  brick: piece(2.2, 10.4),
  setts: [piece(2.05, 2.35), piece(10.25, 10.55)],
  pavement: [strip(-0.3, 13.4, 0, 1), strip(-0.3, 13.4, 2, 3)],
  /** Stone along both pavements. */
  kerbs: [-1, 1].map((side): [Vec2, Vec2] => {
    const i = side < 0 ? 1 : 2
    return [across(-0.2, i), across(13.3, i)]
  }),
}
export const bollards: Vec2[] = [
  ...[2.8, 9.8].flatMap((d) => [-3.7, -2.35, -0.9, 1].map((r) => on[closed](d, r).at)),
  // Where the paved part begins, before the former bank: https://www.geograph.org.uk/photo/921355 (2008)
  ...[-2.35, -0.97, 1, 2.05].map((r) => on[north](88.2, r).at),
]
export const tree: [x: number, z: number, height: number, crown: number] = [...on[closed](6.3, -1.75).at, 9.5, 7.6]
/** The large tree behind the boards of 47. */
export const forecourtTree: [x: number, z: number, height: number, crown: number] = [933.9, -231.2, 13, 10.4]

export const poles = [on[north](1.2, 3.2).at, on[north](47, 6.05).at, on[south](22, 3.49).at]
export const lamps: { at: Vec2; yaw: number }[] = [
  { at: on[north](18.4, 2.95).at, yaw: -1.9 },
  { at: on[north](66, 3.35).at, yaw: -1.8 },
  { at: on[south](31, 2.34).at, yaw: -1.98 },
]
/** Post of the parking bays before 15. */
export const plates: { at: Vec2; yaw: number }[] = [{ at: on[south](51.6, 2.12).at, yaw: 1.2 }]
/** Name plate at the bed on the corner of Paradise Court. */
export const nameplate = { at: [943.36, -213.62] as Vec2, yaw: -0.397, text: 'PARADISE STREET', wide: 1.3 }

/** Fence of black boards with open gates between 46 and 48. */
export const boards: Vec2[][] = [
  [[935.7, -227.5], [936.9, -230]],
  [[938.85, -234.05], [940, -236.9]],
]
/** Both leaves of the gate stand open. */
export const leaves: [Vec2, Vec2][] = [
  [[936.9, -230], [935.2, -229.6]],
  [[938.85, -234.05], [937.2, -234.7]],
]
export const yard: Yard = {
  paving: [
    // Before and beside the Eden Centre
    { ring: [[935.4, -227], [940.3, -237.2], [932.2, -239], [932.7, -240.9], [929.3, -241.6], [924.2, -224.2], [926.6, -230.4]], finish: 'asphalt:#aba69c' }, // prettier-ignore
    // Between 1 City Road, Paradise Court and the back of the Burleigh Street shops
    { ring: [[954.7, -246.1], [963.7, -241.5], [965.8, -243.2], [968.3, -248], [972.1, -251.9], [968, -256], [966.5, -254.5], [964.7, -255.7], [963.1, -249.7], [954.6, -254.3], [953.3, -250]], finish: 'asphalt:#aeaaa3' }, // prettier-ignore
    // Pavement up to the boards
    { ring: [[935.1, -226.8], [936.7, -226.4], [941.4, -236.8], [940.2, -237.4]], finish: 'asphalt:#aeaaa2', y: -0.02 }, // prettier-ignore
  ],
  shrubs: [
    [942.4, -214.62, 0.88, '#7a3a42'],
    [943.75, -214.05, 0.8, '#54703f'],
    [944.9, -213.57, 0.75, '#6c8548'],
    [932.3, -230.6, 1.1, '#3f5f35'],
  ],
  bins: [
    [930.3, -238.4, -0.3, '#2b2d2f'],
    [931.05, -238.2, -0.3, '#274a86'],
  ],
}
/** Bed at the corner of Paradise Court with a brick edge on three sides. */
export const bed: Vec2[] = [
  [942.07, -215.18],
  [945.75, -213.63],
  [945.44, -212.89],
  [941.76, -214.44],
]

export default {
  bounds: [896, -286, 973, -125],
  ways: [south, closed, north],
  kerbs,
  trees: [tree, forecourtTree],
  walls: [
    ...boards.map((b, i): [string, Vec2[], number, number] => ['boards-' + i, b, 0.12, 2]),
    ...leaves.map((b, i): [string, Vec2[], number, number] => ['gate-' + i, b, 0.1, 2]),
  ],
  solids: [
    ...guards(yard).solids,
    ...yard
      .shrubs!.filter(([, , size]) => size > 0.9)
      .map(([x, z, size], i): [string, ReturnType<typeof post>, number] => ['shrub-' + i, post([x, z], size * 0.75), size]),
    ['nameplate', plot(nameplate.at, nameplate.yaw, nameplate.wide, 0.16), 0.75],
    ...bollards.map((p, i): [string, ReturnType<typeof post>, number] => ['bollard-' + i, post(p, 0.16), 1]),
    ...poles.map((p, i): [string, ReturnType<typeof post>, number] => ['pole-' + i, post(p, 0.2), 8]),
    ...lamps.map((p, i): [string, ReturnType<typeof post>, number] => ['lamp-' + i, post(p.at, 0.15), 6]),
    ...plates.map((p, i): [string, ReturnType<typeof post>, number] => ['plate-' + i, post(p.at, 0.1), 2.6]),
  ],
} satisfies PlacePlan
