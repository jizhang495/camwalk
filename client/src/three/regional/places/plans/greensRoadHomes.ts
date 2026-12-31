import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

type Four = [Vec2, Vec2, Vec2, Vec2]
/** Metres along a line from its first point, then to its right. */
const frame = ([x, z]: Vec2, [X, Z]: Vec2) => {
  const d = Math.hypot(X - x, Z - z),
    [u, v] = [(X - x) / d, (Z - z) / d]
  return (s: number, r: number): Vec2 => [x + u * s - v * r, z + v * s + u * r]
}
const box = (at: ReturnType<typeof frame>, [l, r]: Vec2, [n, f]: Vec2): Four => [
  at(l, n),
  at(r, n),
  at(r, f),
  at(l, f),
]
/** The car park, from the end of the drive: metres east, then south. */
export const lot = frame([348.8, -1245.3], [358.5, -1242.87])
export const lotYaw = -0.246
export const cars: [e: number, s: number, paint: number][] = [
  // Centre the cars in marked bays and keep the drive end clear.
  [-3.65, -3.2, 1],
  [3.85, -3.2, 4],
  [8.85, -3.2, 2],
]
/** Along the west edge of the allotments from the south, then east. */
export const plots = frame([303.8, -1267.9], [320.4, -1345])
const outline: Vec2[] = [
  [328.9, -1262.7],
  [340.6, -1293.7],
  [348.3, -1289.1],
  [361.9, -1303.7],
  [354, -1309.7],
  [320.4, -1345],
  [303.8, -1267.9],
]
const inside = ([x, z]: Vec2) =>
  outline.reduce((odd, [a, b], i) => {
    const [c, d] = outline[(i + 1) % outline.length]
    return b > z !== d > z && x < a + ((z - b) / (d - b)) * (c - a) ? !odd : odd
  }, false)
/** Beds of 3.2 by 7.6 m with grass between them. */
export const beds = Array.from({ length: 6 }, (_, row) =>
  Array.from({ length: 9 }, (_, i): Vec2 => [2 + row * 9.6, 1.4 + i * 4.5])
)
  .flat()
  .filter(([s, r]) =>
    (
      [
        [-0.6, -0.6],
        [8.2, -0.6],
        [8.2, 3.8],
        [-0.6, 3.8],
      ] as Vec2[]
    ).every(([a, b]) => inside(plots(s + a, r + b)))
  )
/** A shed stands at the end of these beds, in place of the last rows. */
export const sheds = [3, 9, 16, 20].filter((i) => i < beds.length)
export const shed = (i: number): Vec2 => [beds[i][0] + 6.5, beds[i][1] + 1.6]

const paving = 'flags:#b6af9e'
const east = frame([366.9, -1246.9], [361.8, -1225.6])
// Two benches on the apron, one facing the lawn by the flower bed.
const at = frame([353.4, -1292.9], [360.8, -1285.8])
export const benchYaw = Math.atan2(-7.1, 7.4)
export const benches: [Vec2, number][] = [
  [at(1.628, 0.563), benchYaw],
  [at(7.341, 0.562), benchYaw],
  [[349.21, -1283.35], 0.791],
]
export const ramp = [10.764, 12.21].map((u) => [at(u, -0.131), at(u, -2.172)])
export const jardinieres = [at(10.11, 0.332), at(12.468, -0.372)]

export const garden: Yard = {
  paving: [
    {
      ring: [at(-0.219, -0.133), at(17.78, -0.133), at(17.78, 1.108), at(10.319, 2.075), at(-0.219, 2.387)],
      finish: paving,
    },
    { ring: [at(10.205, 0), at(10.205, -2.819), at(12.873, -2.819), at(12.873, 0)], finish: paving },
    ...[5.477, 16.431].map((u) => ({
      ring: [east(u - 1.629, -0.121), east(u + 1.629, -0.121), east(u + 0.943, 1.824), east(u - 0.943, 1.824)],
      finish: paving,
    })),
  ],
  bins: [[...at(18.056, -0.887), benchYaw, '#284668']],
  shrubs: [
    [348.265, -1284.271, 1.031, '#586d34'],
    [348.729, -1284.853, 0.655, '#788745'],
    [349.617, -1284.782, 1.116, '#505c30'],
    [350.688, -1284.548, 0.821, '#677b33'],
    [351.281, -1284.394, 0.549, '#946a52'],
    [341.661, -1271.597, 1.141, '#54644b'],
    [341.209, -1270.844, 1.624, '#475b43'],
    [340.489, -1271.206, 0.926, '#61804a'],
    [341.666, -1270.081, 0.562, '#c9ac43'],
    [342.313, -1270.538, 0.578, '#788445'],
    [342.645, -1270.932, 0.391, '#d8c05a'],
  ],
}

const limits = guards(garden)
export default {
  bounds: [305, -1325, 368, -1229],
  trees: [
    // The three flowering trees stand on the lawn side of the car park.
    // Projected from the charity's panorama. Crown sizes are approximate.
    [361.16, -1252.74, 4.704, 4.076, 'Prunus'],
    [352.04, -1254.44, 5.247, 4.191, 'Prunus'],
    [343.66, -1256.61, 4.472, 3.744, 'Prunus'],
    // Fruit trees and a purple plum among the plots
    [326.6, -1296, 3.8, 3.4, 'Malus'],
    [337.2, -1309.4, 5.4, 4.6, 'Prunus'],
    [321.8, -1322.6, 4, 3.6, 'Malus'],
  ],
  walls: ramp.map((line, i): [string, Vec2[], number, number] => ['rail-' + i, line, 0.047, 0.88]),
  solids: [
    ...limits.solids,
    ...bushes(garden),
    ...cars.map(([e, s], i): [string, Four, number] => [
      'car-' + i,
      box(lot, [e - 0.95, e + 0.95], [s - 2.2, s + 2.2]),
      1.45,
    ]),
    ...sheds.map((i): [string, Four, number] => {
      const [s, r] = shed(i)
      return ['shed-' + i, box(plots, [s - 1.15, s + 1.15], [r - 0.85, r + 0.85]), 2.1]
    }),
    ...benches.map(([p, turn], i): [string, Four, number] => [
      'bench-' + i,
      plot(p, turn, 1.558, 0.543),
      0.899,
    ]),
    ...jardinieres.map((p, i): [string, Four, number] => ['pot-' + i, plot(p, benchYaw, 0.465, 0.463), 0.678]),
  ],
} satisfies PlacePlan
