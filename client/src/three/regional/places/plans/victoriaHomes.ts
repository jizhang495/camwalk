import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, offset, plot, type Edge, type Quad, type Yard } from '../../yardPlan'

// The service road w3994588 runs north between the cottages. Measure across
// that road towards No. 6 and into the gardens from the pavement w128363753.
// https://www.geograph.org.uk/photo/4475240
const drive: Vec2[] = [
  [334.22, -1187.14],
  [348.83, -1245.3],
]
const at = (u: number, d: number) => offset(drive, d, u)
export const yaw = Math.atan2(-14.61, 58.16)
const setback = (u: number) => (u < 0 ? 1.795 - u * 0.021 : 1.795 + u * 0.04)
const front = (u: number) => at(u, setback(u))

// One low brick wall continues past the end of No. 1. Preserve the
// approach at w126946533 to its west and keep the two gate leaves open
// against the edges of the drive. The bungalows share garden paths.
const boundary = (a: number, b: number): Edge => ({
  kind: 'wall',
  line: [front(a), front(b)],
  height: 0.87,
  tint: 'brick:#9a5547',
  coping: 'brick:#62463d',
})
const hedge = (a: number, b: number, d: number, height: number): Edge => ({
  kind: 'hedge',
  line: [at(a, d), at(b, d)],
  height,
  depth: 0.65,
  tint: '#455934',
})
const path = (a: number, b: number, d0: number, d1: number) => ({
  ring: [at(a, d0), at(a, d1), at(b, d1), at(b, d0)],
  finish: 'flags:#bdb29e',
})
export const garden: Yard = {
  edges: [
    boundary(-47.063, -2.763),
    boundary(2.763, 33.636),
    hedge(-43.37, -35.63, 3.386, 1.305),
    hedge(-24.25, -19.94, 3.078, 0.967),
    hedge(-18.63, -14.114, 2.862, 1.153),
    hedge(12.355, 17.253, 3.549, 0.943),
    hedge(22.74, 29.211, 3.882, 1.038),
  ],
  paving: [
    // w126946683 already serves Nos. 1, 3 and 5.
    path(-28.146, -25.063, 7.18, 8.915),
    path(-6.127, -1.734, 9.313, 10.534),
    path(1.728, 7.238, 9.537, 10.755),
    path(1.728, 32.67, 6.853, 7.943),
    path(18.387, 19.512, 7.943, 9.251),
    path(31.533, 32.67, 7.943, 9.215),
  ],
  shrubs: [
    [...at(-34.654, 4.33), 1.754, '#4a603a'],
    [...at(-30.956, 3.864), 1.181, '#445233'],
    [...at(-17.562, 4.289), 1.958, '#4d6337'],
    [...at(-15.665, 4.039), 0.967, '#698245'],
    [...at(-5.874, 3.493), 1.002, '#60723f'],
    [...at(6.206, 4.068), 1.282, '#577046'],
    [...at(16.535, 4.672), 1.592, '#50623e'],
  ],
}
export const posts = [
  -47.063, -42.143, -37.16, -32.153, -27.221, -22.34, -17.369, -12.494, -7.61, 7.839, 12.971, 18.123, 23.26,
  28.471, 33.636,
].map(front)
export const gate = [-2.763, 2.763].map((u) => [front(u), at(u, 4.287)])
// NaPTAN 0500CCITY095, n533790954. A flag without a shelter.
export const stop: Vec2 = [304.13, -1196.68]
const limits = guards(garden)
export default {
  bounds: [286, -1205, 369, -1178],
  walls: [
    ...limits.walls,
    ...gate.map((line, i): [string, Vec2[], number, number] => ['leaf-' + i, line, 0.068, 1.08]),
  ],
  solids: [
    ...bushes(garden),
    ...posts.map((p, i): [string, Quad, number] => ['post-' + i, plot(p, yaw, 0.352, 0.359), 1.003]),
    ...gate.map(([p], i): [string, Quad, number] => ['gate-' + i, plot(p, yaw, 0.445, 0.452), 1.417]),
    ['stop', plot(stop, yaw, 0.117, 0.118), 2.96],
  ],
} satisfies PlacePlan
