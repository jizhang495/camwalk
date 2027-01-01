import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// Each origin is on the shared wall at the line of the two bedroom fronts.
// UPRN points, the EA roof breaks and the No. 7 sales plan agree on six
// pairs with recessed sitting rooms. The neighbouring terraces are narrower.
type Pair = [
  left: string,
  right: string,
  x: number,
  z: number,
  yaw: number,
  ridge: number,
  leftPath: number,
  rightPath: number,
]
const pairs: Pair[] = [
  ['w179424774', 'w201629939', -1783.226, 2733.001, -0.275868, 4.62, 7.295, 7.156],
  ['w179424804', 'w201629961', -1761.192, 2739.132, -0.266916, 4.53, 6.846, 6.931],
  ['w201629964', 'w201629909', -1773.733, 2763.075, 2.93385, 4.63, 6.658, 6.48],
  ['w201629923', 'w201629950', -1794.569, 2758.418, 2.925567, 4.61, 6.535, 6.6],
  ['w201629979', 'w201629937', -1815.187, 2751.507, 2.942787, 4.56, 4.385, 4.554],
  ['w201629949', 'w201629966', -1836.471, 2746.861, 2.944691, 4.63, 4.636, 4.816],
]
export const depth = 8.32,
  step = 2.78
export const units = pairs.flatMap(([left, right, x, z, yaw, ridge, l, r]) =>
  ([-1, 1] as const).map((side) => {
    const id = side < 0 ? left : right
    const line = frameAt([x, z], yaw)
    const at = (u: number, v: number) => line(side * u, v)
    const width = id === 'w201629966' ? 9.684 : 9.94
    return { id, at, x, z, yaw, ridge, side, width, reach: side < 0 ? l : r }
  })
)
export type Unit = (typeof units)[number]
export const corner = units.find((s) => s.id === 'w201629961')!
export const conservatory = { left: 0.91, right: 4.05, to: -10.69 }

export const cromeWalls = Object.fromEntries(
  units.map((h) => {
    const { id, at, width } = h
    const ring = [
      at(0, -step),
      at(2.33, -step),
      at(2.33, -0.51),
      at(3.88, -0.51),
      at(3.88, 0),
      at(width, 0),
      at(width, -depth),
    ]
    if (h === corner) {
      const { left, right, to } = conservatory
      ring.push(at(right, -depth), at(right, to), at(left, to), at(left, -depth))
    }
    ring.push(at(0, -depth))
    if (h.side < 0) ring.reverse()
    return [id, { corners: 6, ring: ring.flat() }]
  })
)

// Measured to the path centre. Stop the entrance strip by its near edge. The turn round the
// right-hand gable and the two steps and rails are specific to No. 7.
const paths: NonNullable<Yard['paving']> = []
function pave({ at }: Unit, l: number, r: number, from: number, to: number, finish: string) {
  const ring = [at(l, from), at(r, from), at(r, to), at(l, to)]
  paths.push({ ring, finish, y: 0.024 })
}
for (const h of units) {
  pave(h, 2.515, 3.607, -0.54, h.reach - 0.706, 'stone:#a69a82')
  pave(h, 3.607, h.width, -0.018, 0.741, 'stone:#988e7a')
}
pave(corner, corner.width, 10.576, -8.639, 0.741, 'stone:#9b947f')
pave(corner, 0.378, corner.width, -10.882, -8.31, 'stone:#938975')

// Mesh on concrete posts turns into open timber rails at the lawn.
// The path out to the paddock lies on the other side of both.
const { at, yaw } = corner
export const wire = [at(12.906, -14.742), at(10.701, 0.871)]
export const rails = [wire[1], at(9.586, 5.584)]
const shed = at(10.445, -11.883)
export const gardens: Yard = {
  paving: paths,
  sheds: [
    {
      at: shed,
      yaw: yaw - Math.PI / 2,
      size: [2.541, 2.161, 2.173, 2.173],
      walls: 'brick:#8b704e',
      roof: 'felt:#484748',
      door: '#555148',
    },
  ],
  shrubs: [
    [...at(-2.212, -1.046), 1.216, '#556630'],
    [...at(0.266, -2.472), 0.618, '#69763e'],
    [...at(5.76, -15.361), 2.066, '#7b4b52'],
    [...at(11.822, -13.374), 2.196, '#54703f'],
    [...units[1].at(6.253, 1.393), 0.694, '#526533'],
    [...units[4].at(8.662, 1.233), 1.108, '#666c41'],
    [...units[6].at(4.788, 1.277), 0.576, '#65563c'],
    [...units[7].at(4.118, 1.148), 0.784, '#607339'],
    [...units[9].at(0.733, -1.876), 0.672, '#657145'],
    [...units[11].at(8.518, 1.234), 1.247, '#536736'],
  ],
  bins: [
    [...at(11.435, -15.343), yaw + Math.PI, '#355a84'],
    [...at(10.662, -15.353), yaw + Math.PI, '#363c3c'],
  ],
}
const boundary = guards(gardens)
export const handrails = [2.559, 3.531]
export default {
  bounds: [-1847, 2724, -1744, 2766],
  homes: Object.keys(cromeWalls),
  trees: [
    [...at(9.32, 5.352), 4.044, 4.23],
    [...at(10.91, -17.96), 5.441, 5.763],
  ],
  walls: [
    ['garden-wire', wire, 0.086, 1.042],
    ['timber-rails', rails, 0.123, 0.878],
  ],
  solids: [
    ...boundary.solids,
    ...bushes(gardens),
    ['pump', plot(at(5.845, -8.586), yaw, 1.17, 0.525), 0.988],
    ...handrails.map((u, i): NonNullable<PlacePlan['solids']>[number] => [
      'handrail-' + i,
      plot(at(u, 0.081), yaw, 0.05, 1.023),
      1.02,
    ]),
  ],
} satisfies PlacePlan
