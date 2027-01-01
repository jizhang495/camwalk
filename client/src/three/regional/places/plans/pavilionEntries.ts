import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, type Yard } from '../../yardPlan'

// C, D and E face the car park. F, G and H face the lawn. The curved
// Pavilion B has entrances at both ends.
// Use each building plan's origin and the bearing of its outer wall.
// The walks stop at the eaves, about 1.3 m short of the recessed doors.
const northYaw = Math.PI - 0.042,
  southYaw = -0.569,
  north = frameAt([-1117.076945, -714.161067], northYaw),
  south = frameAt([-1124.503638, -690.61214], southYaw),
  cYaw = Math.PI - 0.094952,
  eYaw = Math.PI - 0.226018,
  gYaw = -0.441859,
  hYaw = -0.523101,
  c = frameAt([-1084.00855, -713.03268], cYaw),
  d = frameAt([-1051.45779, -708.6803], Math.PI - 0.164281),
  e = frameAt([-1019.81757, -701.99261], eYaw),
  f = frameAt([-1038.33275, -644.09801], -0.37753),
  g = frameAt([-1067.91886, -656.85109], gYaw),
  h = frameAt([-1097.1579, -672.05855], hYaw)

export const flowers = { at: c(2.127, 15.508), yaw: cYaw }
export const readerPost = { at: south(1.391, 14.14), yaw: southYaw }

export const lampWalls = [
  [e(-1.29, 11.02), e(-1.29, 13.48)],
  [e(1.695, 11.02), e(1.695, 13.48)],
  [f(-1.62, 11.12), f(-1.62, 13.52)],
  [f(1.29, 11.12), f(1.29, 13.52)],
  [c(-1.29, 11.02), c(-1.29, 13.48)],
  [c(1.41, 11.02), c(1.41, 13.48)],
  [d(-1.29, 11.02), d(-1.29, 13.48)],
  [d(1.41, 11.02), d(1.41, 13.48)],
  // G and H have off-centre mapped approaches. Splay the left return
  // to keep clear of the full width of the paths from the lawns.
  [g(-2.08, 10.99), g(-2.612, 13.51)],
  [g(1.29, 10.99), g(1.29, 13.51)],
  [h(-1.49, 10.96), h(-1.99, 13.48)],
  [h(1.29, 10.96), h(1.29, 13.48)],
  [north(-1.29, 11.22), north(-1.29, 13.78)],
  [north(1.33, 11.22), north(1.33, 13.78)],
  [south(-1.71, 11.22), south(-2.23, 13.94)],
  [south(1.29, 11.22), south(1.29, 13.94)],
]
export const nameBoards = [
  { at: e(-2.689, 13.996), yaw: eYaw + 0.159, wing: 'E' },
  { at: c(-1.472, 14.894), yaw: cYaw + 1.591, wing: 'C' },
  { at: g(-3.77, 15.44), yaw: gYaw + 1.622, wing: 'G' },
  { at: h(-3.02, 14.916), yaw: hYaw + 1.646, wing: 'H' },
  { at: north(-1.67, 14.86), yaw: northYaw + 1.54, wing: 'B' },
  { at: south(-2.338, 15.1), yaw: southYaw + 1.58, wing: 'B' },
]

// Gratings across the joint between the flags and the aggregate.
export const drains = [
  [c(-1.164, 16.42), c(1.284, 16.42)],
  [g(-2.501, 13.51), g(1.176, 13.51)],
  [h(-1.87, 13.48), h(1.176, 13.48)],
  [north(-1.926, 17.23), north(1.894, 17.23)],
  [south(-2.114, 13.94), south(1.175, 13.94)],
]

export const entries: Yard = {
  paving: [
    // Join the two sheltered side doors and the bench to the paths
    // below the landings. These flags tuck under the existing walks.
    {
      ring: [
        e(4.32, -11.14),
        e(6.72, -11.14),
        e(6.72, -15.992),
        e(1.23, -15.992),
        e(1.23, -14.948),
        e(4.32, -14.948),
      ],
      finish: 'flags:#dfccac',
      y: -0.024,
    },
    {
      ring: [f(-3.98, -11.17), f(-6.69, -11.17), f(-6.69, -16.01), f(-3.98, -16.01)],
      finish: 'flags:#dccbac',
      y: -0.024,
    },
    {
      ring: [e(-9.9, 13.51), e(9.41, 13.51), e(10.21, 19.51), e(-10.81, 19.51)],
      finish: 'aggregate:#b19a85',
      y: -0.033,
    },
    {
      ring: [e(-1.29, 10.81), e(1.695, 10.81), e(1.695, 16.42), e(-1.29, 16.42)],
      finish: 'flags:#baaf9b',
      y: -0.017,
    },
    {
      ring: [f(-1.62, 10.89), f(1.29, 10.89), f(1.29, 16.42), f(-1.62, 16.42)],
      finish: 'flags:#b0a18c',
      y: -0.017,
    },
    {
      ring: [c(-9, 13.51), c(9.41, 13.51), c(10.21, 19.1), c(-11.9, 19.1)],
      finish: 'aggregate:#b19881',
      y: -0.033,
    },
    {
      ring: [c(-1.29, 10.81), c(1.41, 10.81), c(1.41, 16.42), c(-1.29, 16.42)],
      finish: 'flags:#aaa08f',
      y: -0.017,
    },
    {
      ring: [d(-1.29, 10.81), d(1.41, 10.81), d(1.41, 16.42), d(-1.29, 16.42)],
      finish: 'flags:#baaf9b',
      y: -0.017,
    },
    {
      ring: [g(-2.08, 10.79), g(1.29, 10.79), g(1.29, 13.51), g(-2.612, 13.51)],
      finish: 'flags:#dfcfb4',
      y: -0.017,
    },
    {
      ring: [g(-2.612, 13.51), g(1.29, 13.51), g(-0.44, 20.54), g(-2.09, 20.54)],
      finish: 'aggregate:#90775c',
      y: -0.026,
    },
    {
      ring: [h(-1.49, 10.77), h(1.29, 10.77), h(1.29, 13.48), h(-1.99, 13.48)],
      finish: 'flags:#d4c39f',
      y: -0.017,
    },
    {
      ring: [h(-1.99, 13.48), h(1.29, 13.48), h(0.181, 22.02), h(-1.481, 22.02)],
      finish: 'aggregate:#9d7e68',
      y: -0.026,
    },
    {
      ring: [north(-8.93, 15.15), north(9.33, 15.15), north(9.33, 19.2), north(-8.93, 19.2)],
      finish: 'aggregate:#b1967d',
      y: -0.033,
    },
    {
      ring: [north(-1.29, 11.05), north(1.33, 11.05), north(1.33, 17.23), north(-1.29, 17.23)],
      finish: 'flags:#a69986',
      y: -0.017,
    },
    {
      ring: [south(-1.71, 11.05), south(1.29, 11.05), south(1.29, 13.94), south(-2.23, 13.94)],
      finish: 'flags:#afa089',
      y: -0.017,
    },
    {
      ring: [south(-2.23, 13.94), south(1.29, 13.94), south(-0.119, 21.4), south(-1.859, 21.4)],
      finish: 'aggregate:#a68262',
      y: -0.026,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [e(-3.917, 14.277), e(-1.585, 14.277)],
      depth: 0.47,
      height: 0.276,
      tint: '#63813e',
    },
    {
      kind: 'leaves',
      line: [e(-8.42, 12.67), e(-2.176, 12.67)],
      depth: 1.46,
      height: 1.475,
      tint: '#6b854a',
    },
    {
      kind: 'leaves',
      line: [e(2.401, 12.79), e(8.43, 12.79)],
      depth: 1.61,
      height: 1.458,
      tint: '#798c49',
    },
    {
      kind: 'leaves',
      line: [e(2.331, 13.44), e(2.331, 15.897)],
      depth: 1.09,
      height: 1.418,
      tint: '#748c45',
    },
    {
      kind: 'leaves',
      line: [e(2.473, -19.61), e(-0.7, -19.61)],
      depth: 1.13,
      height: 2.271,
      tint: '#46602f',
    },
    { kind: 'leaves', line: [c(-8.91, 12.65), c(-1.855, 12.65)], depth: 1.53, height: 1.422, tint: '#658044' },
    { kind: 'leaves', line: [c(2.1, 12.68), c(8.68, 12.68)], depth: 1.52, height: 1.391, tint: '#6b8041' },
    { kind: 'leaves', line: [c(-2.26, 13.29), c(-2.26, 16.097)], depth: 1.31, height: 1.284, tint: '#6d8449' },
    { kind: 'leaves', line: [c(2.18, 13.29), c(2.18, 14.42)], depth: 1.12, height: 1.308, tint: '#798f44' },
    // The tree stands in a low bed at the service road corner.
    {
      kind: 'leaves',
      line: [c(-11.48, 11.25), c(-11.48, 13.627), c(-10.087, 14.2), c(-8.942, 14.2)],
      depth: 1.383,
      height: 0.613,
      tint: '#526f37',
    },
    { kind: 'leaves', line: [g(-8.27, 12.16), g(-2.989, 12.16)], depth: 1.25, height: 0.495, tint: '#828159' },
    { kind: 'leaves', line: [g(1.9, 12.15), g(8.33, 12.15)], depth: 1.2, height: 0.461, tint: '#858558' },
    { kind: 'leaves', line: [h(-8.46, 12.21), h(-2.53, 12.21)], depth: 1.28, height: 0.481, tint: '#81805b' },
    { kind: 'leaves', line: [h(1.91, 12.16), h(8.47, 12.16)], depth: 1.3, height: 0.506, tint: '#757d51' },
    {
      kind: 'leaves',
      line: [north(-8.8, 14.55), north(-2.42, 14.55)],
      depth: 1.4,
      height: 1.39,
      tint: '#66824b',
    },
    {
      kind: 'leaves',
      line: [north(2.31, 14.55), north(8.44, 14.55)],
      depth: 1.4,
      height: 1.39,
      tint: '#687b43',
    },
    {
      kind: 'leaves',
      line: [south(-8.4, 12.61), south(-2.7, 12.61)],
      depth: 1.23,
      height: 0.522,
      tint: '#82805c',
    },
    {
      kind: 'leaves',
      line: [south(1.95, 12.61), south(8.25, 12.61)],
      depth: 1.23,
      height: 0.54,
      tint: '#838258',
    },
  ],
  cars: [parked(e(-6.51, 15.124), e(-9.06, 15.124), 3, 0.95), parked(e(5.821, 15.197), e(8, 15.197), 6, 0.876)],
}
const yard = guards(entries)

export default {
  bounds: [-1141, -735, -1004, -628],
  trees: [
    [...c(-10.84, 13.4), 9.46, 5.92],
    [...h(-11.71, 18.15), 3.97, 2.18],
  ],
  walls: [
    ...yard.walls,
    ...lampWalls.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['lamp-' + i, line, 0.23, 0.57]),
  ],
  solids: [
    ...yard.solids,
    ...nameBoards.map(({ at, yaw }, i): NonNullable<PlacePlan['solids']>[number] => [
      i ? 'name-' + i : 'name',
      plot(at, yaw, 2.31, 0.151),
      1.21,
    ]),
    ['bed', plot(flowers.at, flowers.yaw, 1.33, 1.82), 0.142],
    ['post', plot(c(1.935, 14.888), flowers.yaw, 0.082, 0.082), 1.337],
    ['reader', plot(readerPost.at, readerPost.yaw, 0.113, 0.088), 1.165],
    ['seat', plot(e(2.672, -15.282), eYaw, 1.5, 0.52), 0.91],
  ],
} satisfies PlacePlan
