import { behind, facing, parkedRow, ruler, solids, type Offsets } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { guards, type Yard } from '../../yardPlan'

// Arbury Road, from the end of the cycle tracks by the school to Milton
// Road. Distances increase south-east. Keep the six mapped walks in
// place, including the two cross streets and the bend into Maio Road.
const way = 'w37632871'
export const street = ruler([
  [837.8, -2293.9],
  [847.5, -2282.7],
  [857.8, -2269.6],
  [904.3, -2205.5],
  [920.3, -2182.5],
  [960.8, -2125.8],
  [999.5, -2073.2],
  [1033.7, -2027.7],
  [1083.6, -1958.4],
  [1093.6, -1945.3],
  [1112.5, -1918.7],
  [1145, -1875.1],
])

// WSP's survey gives 7.6–7.7 m PLUS a 2 m parking strip opposite 100,
// narrowing to 5.5 + 1.8 m at 84 and 7.1 m total at the far end.
// https://arera.org.uk/wp-content/uploads/2025/06/MRA-RPS-190625.pdf#page=2
// The 5 m way tag is close to the narrow running width. Split the extra
// metres between the two sides by the positions of the mapped footways.
export type Side = -1 | 1
type Profile = [distance: number, kerb: number, back: number][]
const north: Profile = [
  [0, 4.12, 6.23],
  [15, 4.9, 7.13],
  [31, 5.05, 7.75],
  [110, 5.08, 7.77],
  [138, 5.08, 7.94],
  [143, 5.05, 7.91],
  [148, 3.76, 5.97],
  [202, 3.74, 6.25],
  [215, 3.73, 6.33],
  [274, 3.78, 6.25],
  [330, 3.53, 5.74],
  [365, 3.48, 5.73],
  [410, 3.68, 5.95],
  [434, 3.54, 5.85],
  [469, 3.71, 5.96],
  [496, 3.55, 5.8],
  [510, 2.5, 4.7],
]
const south: Profile = [
  [0, 4.5, 7.44],
  [15, 4.59, 7.38],
  [33, 4.61, 7.56],
  [105, 4.56, 7.47],
  [138, 4.37, 6.58],
  [147, 3.67, 6.37],
  [203, 3.59, 5.57],
  [273, 3.54, 5.62],
  [331, 3.84, 5.98],
  [391, 3.69, 5.83],
  [432, 3.7, 5.95],
  [468, 3.47, 5.63],
  [496, 3.55, 5.7],
  [510, 2.5, 4.7],
]
const profile = { [-1]: north, 1: south }
export const offsets = (side: Side, i: 1 | 2): Offsets => profile[side].map((row) => [row[0], side * row[i]])
export const left = offsets(-1, 1),
  right = offsets(1, 1)

// The August 2021 approach shows a queue, not a permanent second row.
// Leave room for passing and keep each side entrance clear.
// https://arera.org.uk/the-bid-for-new-zebra-crossing-is-simply-the-latest-effort-to-get-safety-improved-on-arbury-road-east/
export const cars = parkedRow(street, right, [
  [17.7, 2, true, 'hatch'],
  [32.8, 0, true, 'saloon'],
  [38.6, 4, false, 'hatch'],
  [49.4, 6, true, 'estate'],
  [57.4, 1, true, 'hatch'],
  [83.6, 3, true, 'saloon'],
  [90.5, 0, false, 'hatch'],
  [116.9, 1, true, 'estate'],
  // Park between the paired paths to the five houses opposite Arbury Lodge.
  [158.7, 5, true, 'hatch'],
  [169.3, 0, true, 'estate'],
  [181.1, 6, true, 'saloon'],
  [226.7, 2, false, 'hatch'],
  [253, 4, true, 'saloon'],
  [369.5, 5, true, 'hatch'],
  [394.2, 1, true, 'estate'],
  [417.3, 3, false, 'hatch'],
  [441.2, 0, true, 'saloon'],
])

// Plain grey columns on both pavements, parking plates on the south.
// The positions between photographed lights are estimates. The plates
// suggest the scheme without assuming current hours of enforcement.
const posts = (side: Side, stations: number[], setback = 0.26) => {
  const line = side < 0 ? left : right
  return stations.map((s) => ({ at: behind(street, line, s, setback), yaw: facing(street, line, s) }))
}
export const lamps = [
  ...posts(-1, [53.4, 92.7, 137.8, 191.7, 241.4, 318.9, 374.3, 425.8, 463.8]),
  ...posts(1, [61.2, 111.6, 172.4, 288.2, 386.6]),
  ...posts(1, [222.9], 1.86),
]
export const plates = [...posts(1, [13.5, 321.4, 367, 438.5]), ...posts(1, [194.3, 242.4], 1.86)]
export const poles = [behind(street, left, 291.4, 2.18), behind(street, left, 435.7, 1.97)]

// The white gabled garage, rendered wall and dark boards in Geograph
// 7053179, 2021. Leave the w4047745 cycle path west of the gateposts.
// The EA TL4560 surface suggests a broad tree over the wall and a much
// lower crown behind the fence. The concealed end of the fence is estimated.
const { at } = street
export const garageYard: Yard = {
  edges: [
    // The low clipped hedge along the garage drive in the no. 100 brochure.
    { kind: 'privet', line: [at(63.18, -8.85), at(62.98, -16.02)], height: 1.04, depth: 0.43, tint: '#729242' },

    {
      kind: 'wall',
      line: [at(443.81, -6.31), at(450.5, -6.14)],
      height: 1.09,
      tint: 'render:#ddd9cd',
      coping: '#87594d',
    },
    { kind: 'palings', line: [at(450.5, -6.14), at(466.31, -6.03)], height: 1.86, tint: '#49382e' },
  ],
  paving: [
    // The last few metres of the drive to 100 behind the paired houses.
    {
      ring: [at(63.04, -23.73), at(65.95, -23.95), at(65.82, -19.8), at(63.39, -19.7)],
      finish: 'asphalt:#817771',
      y: -0.019,
    },
    {
      ring: [at(443.77, -6.34), at(443.71, -5.74), at(452.91, -5.74), at(452.91, -6.28)],
      finish: 'aggregate:#ae906f',
      y: -0.012,
    },
  ],
  shrubs: [
    [...at(444.9, -5.97), 0.41, '#455929'],
    [...at(446.54, -5.96), 0.39, '#536939'],
    [...at(451.78, -5.92), 0.45, '#506a3b'],
    [...at(452.31, -5.92), 0.39, '#4c6330'],
  ],
}

export default {
  bounds: [832, -2297, 1148, -1873],
  ways: [way],
  unraised: [way],
  kerbs: { [way]: profile },
  homes: ['w162261072', 'w162277045'],
  trees: [
    // Garden crowns in the 2017 speed-limit view and the TL4560 returns.

    [...at(147.9, -8.22), 5.53, 4.92],
    [...at(292.63, 9.26), 6.82, 5.9],
    [...at(322.94, 8.11), 4.18, 3.59],
    [...at(398.5, -8.03), 6.89, 5.44],
    [...at(428.81, -8.96), 10.72, 10.8],

    [...at(435.16, -8.56), 10.72, 10.95],
    [...at(464.3, -8.54), 5.13, 5.42],
    [...at(467.82, -10.78), 4.82, 5.21],
  ],
  walls: guards(garageYard).walls,
  solids: [
    ...solids.cars(cars),
    ...solids.posts(
      'lamp',
      lamps.map((p) => p.at),
      0.16,
      7.6
    ),
    ...solids.posts(
      'plate',
      plates.map((p) => p.at),
      0.08,
      2.6
    ),
    ...solids.posts('telegraph', poles, 0.22, 8.4),
  ],
} satisfies PlacePlan
