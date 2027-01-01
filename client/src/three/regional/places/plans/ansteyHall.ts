import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { axis, type Range } from './ansteyFarm'

// The north front faces the lawn. Maris Lane, the lodge and the
// cartshed follow two other bearings. Keep the mapped road clear where
// it runs closer to the brickwork than in the Environment Agency grid.
export const hall = axis([-500.2, 3462.3], 2.756673)
export const lodge = axis([-457.1, 3424.1], 2.565674)
export const garage = axis(lodge.origin, lodge.yaw - 0.085)

// The roof returns turn at the stable, then again at the long lean-to.
export const clock = axis(lodge.origin, lodge.yaw + 0.032)
export const clinics = axis(lodge.origin, lodge.yaw + 0.057)
export const stores = axis(lodge.origin, clock.yaw + 0.186)

export const stable = {
  north: [-9.427, -2.43, -19.89, -14.093],
  south: [-9.427, -2.43, -37.816, -24.77],
  left: [-2.43, 0.172, -19.217, -14.093],
  right: [-2.43, 0.172, -37.816, -32.123],
} satisfies Record<string, Range>

export const eastRange = {
  north: [-27.049, -10.077, -6.51, -1.994],
  end: [-31.071, -26.651, -17.674, -5.826],
} satisfies Record<string, Range>

export const coach = {
  range: [-21.061, -4.139, 6.523, 12.009],
  tower: [-23.481, -20.176, 3.076, 6.523],
} satisfies Record<string, Range>

export const lean: Range = [-27.523, -4.662, -39.219, -34.636]

export const house = {
  extension: [-4.051, 7.839, -15.29, -2.139],
  main: [7.839, 34.327, -13.457, -2.139],
  east: [7.839, 14.249, -14.972, -13.457],
  west: [27.009, 34.327, -14.972, -13.457],
  entry: [18.671, 22.899, -2.139, -1.561],
  returnWing: [4.713, 8.55, -2.139, 8.239],
  bow: [18.713, 22.151, -15.147, -13.457],
} satisfies Record<string, Range>

export const gatehouse = {
  left: [-3.567, -0.724, -8.291, -1.312],
  rear: [-0.724, 4.412, -8.291, -3.378],
  end: [3.511, 4.412, -3.378, -1.312],
  door: [4.412, 7.446, -2.129, -1.454],
  south: [-4.921, 0.119, -13.972, -8.291],
  railing: [-0.724, 3.511, -1.494, -1.312],
  eastPier: [7.118, 7.696, -2.099, -1.474],
  westPier: [11.48, 12.061, -2.099, -1.474],
  leaves: [7.696, 11.48, -1.883, -1.754],
} satisfies Record<string, Range>

export const annexe = {
  end: [-13.1, -5.212, -11.654, 0.363],
  link: [-5.212, -4.051, -10.966, 0.067],
  low: [-25.261, -16.518, -15.692, -3.138],
  passage: [-16.518, -13.1, -7.168, -5.029],
} satisfies Record<string, Range>

export const lodgeWing = {
  north: [-10.312, -3.567, -4.275, -1.312],
  south: [-10.312, -4.921, -7.941, -4.275],
} satisfies Record<string, Range>

export const cart: Range = [12.163, 34.431, -8.462, -2.14]

function closed(frame: typeof hall, parts: Range[]): OpenFloor {
  return {
    solid: parts.map(([l, r, b, f]) => boxAt(frame.at((l + r) / 2, (b + f) / 2), frame.yaw, r - l, f - b)),
    ceilings: [],
    walks: [],
  }
}

// w32861783 passes through the large arch, left open in the
// April 2021 photograph. The old solid rectangle cut the drive in two.
function through(): OpenFloor {
  const floor = closed(clock, Object.values(stable))
  const [l, r, , s] = stable.south,
    n = stable.north[2]
  const centre = clock.at((l + r) / 2, (s + n) / 2)
  floor.ceilings.push(boxAt(centre, clock.yaw, r - l, n - s))
  floor.walks.push([clock.at(l - 0.083, -22.296), clock.at(r + 0.083, -22.457)])
  return floor
}

// The 2025 visit was by invitation. The historic doors to the house
// and the iron gate in front of the domestic lodge both stay closed.
export const ansteyHallGround = new Map<string, OpenFloor>([
  ['w32861787', closed(hall, Object.values(house))],
  ['w150902643', closed(lodge, Object.values(gatehouse))],
  ['w179268383', closed(hall, Object.values(annexe))],
  ['w179268407', closed(lodge, Object.values(lodgeWing))],
  ['w970755059', closed(garage, [cart])],
  ['w179268382', through()],
  ['w179268376', closed(hall, Object.values(coach))],
  ['w179268426', closed(clinics, Object.values(eastRange))],
  ['w179268419', closed(stores, [lean])],
])

const p = hall.at
// Leave a break in the garden wall opposite the entrance steps.
// The mapped line of w32861783 remains open north of the garden.
export const eastBed = [p(8.57, 25.431), p(16.58, 28.011), p(22.332, 28.322)]
export const westBed = [p(23.984, 28.393), p(30.123, 28.521), p(37.051, 28.611)]
export const terraceEdge = [p(21.18, -19.19), p(33.67, -19.19)]
export const conifers = [p(17.622, -0.809), p(23.529, -0.817)]

// The iron leaves stand back from the eastern approach to the arch.
export const southGate = [stores.at(lean[0], lean[3]), clock.at(-32.915, -24.833)]
export const bollards = [clock.at(-9.761, -24.461), clock.at(-9.761, -20.117)]
export const northGate = [clock.at(-32.915, -19.931), clinics.at(-31.071, -17.674)]

type Solid = NonNullable<PlacePlan['solids']>[number]

export default {
  bounds: [-540, 3417, -431, 3477],
  homes: [...ansteyHallGround.keys()],
  trees: [
    [...p(33.11, 16.68), 17.94, 13.658],
    [...p(33.73, 6.85), 11.99, 8.18],
  ],
  walls: [
    ['terrace-edge', terraceEdge, 0.234, 0.367],
    ['east-bed', eastBed, 0.278, 0.451],
    ['west-bed', westBed, 0.278, 0.451],
    ['south-pier', southGate, 0.302, 2.289],
    ['north-pier', northGate, 0.302, 2.289],
  ],
  solids: [
    ['steps', boxAt(p(20.785, -0.702), hall.yaw, 3.809, 1.712), 0.648],
    ['terrace', boxAt(p(16.032, -14.007), hall.yaw, 2.719, 1.089), 0.389],
    ...bollards.map((q, i): Solid => ['bollard-' + i, boxAt(q, clock.yaw, 0.301, 0.301), 0.618]),
    ...conifers.map((q, i): Solid => ['conifer-' + i, boxAt(q, hall.yaw, 0.539, 0.558), 6.621]),
  ],
} satisfies PlacePlan
