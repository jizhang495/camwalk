import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { orielPlans } from '../../honeyMewsPlan'
import { parked, plot, type Vehicle } from '../../yardPlan'

// Honey Hill Mews: the paved mews with its garages, the strip to Pound Hill, the terrace
// garden above the cobbled lane and the gardens to Honey Hill. The painter in
// places/honeyMews.ts lists the photographs and what is an estimate.
type Frame = (u: number, out: number) => Vec2
const frame =
  ([x, z]: Vec2, [c, s]: Vec2): Frame =>
  (u, out) => [x + u * c - out * s, z + u * s + out * c]
/** Metres along the lane from School House eastward, then away from the flats. Shared with poundHill.ts. */
export const lane = frame([-333.7, -766.9], [0.7994, 0.6008])
/** Metres along the front to Pound Hill from the canted corner, then out to the street. */
export const pound = frame([-337.1, -807.5], [-0.4408, 0.8976])

/** Wall of the terrace along the lane, with the gaps of both flights, and the cheeks of the steps. */
const face = -14.24
export const flights = [-10.6, 4.06]
export const flightWide = 1.5
export const terraceHigh = 1.3
const [f, g] = flights,
  half = flightWide / 2 + 0.16
export const terraceWalls: [line: Vec2[], high: number][] = [
  [[lane(-15.9, face), lane(f - half, face), lane(f - half, -16.25)], terraceHigh],
  [[lane(f + half, -16.25), lane(f + half, face), lane(g - half, face), lane(g - half, -16.25)], terraceHigh],
  [[lane(g + half, -16.25), lane(g + half, face), lane(17.2, face), lane(17.6, -15.2)], terraceHigh],
]
export const wallThick = 0.3

/** End of the mews: dark gate beside the last block, then a cream wall. */
const endAt = (t: number): Vec2 => [-299.4 + 0.582 * t, -784.3 - 0.813 * t]
export const endGate: Vec2[] = [endAt(0.12), endAt(1.12)]
export const endWall: Vec2[] = [endAt(1.22), endAt(6.63)]
/** Brick wall from there back to the garages. */
export const sideWall: Vec2[] = [endAt(6.63), [-305.45, -796.75]]
/** Wall with a green door between the garages. */
export const linkWall: Vec2[] = [
  [-315.25, -804.05],
  [-313.05, -802.45],
]
/** Low wall in front of the gardens on Honey Hill, with one gap. */
const hill = (t: number, out = 4.7): Vec2 => [-253.9 - 0.635 * t - 0.773 * out, -810.1 + 0.773 * t - 0.635 * out]
export const hillWalls: Vec2[][] = [
  [hill(36.2), hill(47)],
  [hill(48.3), hill(62)],
]
export const hillGarden = hill

export const cars: Vehicle[] = [
  parked(pound(7.1, 3.35), pound(20, 3.35), 2, 1),
  parked(pound(13.2, 3.3), pound(26, 3.3), 0, 0.92),
]
/** Boxed bays that reach down to the pavement: middle and width along the front. */
export const bays: [at: number, wide: number][] = [
  [10.66, 1.6],
  [15.63, 1.64],
]
export const rail: Vec2[] = [pound(7.2, 0.08), pound(7.2, 0.64)]

type Wall = NonNullable<PlacePlan['walls']>[number]
const plan: PlacePlan = {
  bounds: [-350, -821, -263, -763],
  ways: ['w146196550', 'w146623243', 'w146623247'],
  unraised: ['w146196550'],
  trees: [
    [...pound(2.1, 3.5), 8.5, 5, 'Tilia'],
    [...lane(8.2, -15.5), 3.4, 2.6, 'Acer'],
    [-292.6, -785.4, 6.6, 4.6],
    [-287.6, -780.2, 7.4, 5.2],
  ],
  walls: [
    ...terraceWalls.map(([line, high], i): Wall => ['terrace-' + i, line, wallThick, high]),
    ['gate', endGate, 0.12, 1.75],
    ['end', endWall, 0.26, 1.85],
    ['side', sideWall, 0.26, 1.75],
    ['link', linkWall, 0.26, 2.3],
    ...hillWalls.map((line, i): Wall => ['hill-' + i, line, 0.26, 0.6]),
    ['rail', rail, 0.08, 1.05],
  ],
  solids: [
    ...cars.map(({ at, yaw, scale }, i): NonNullable<PlacePlan['solids']>[number] => ['car-' + i, plot(at, yaw, 1.8, 4.4 * scale), 1.45]),
    ...bays.map(([u, w], i): NonNullable<PlacePlan['solids']>[number] => ['bay-' + i, plot(pound(u, 0.12), Math.atan2(-0.8976, -0.4408), w, 0.5), 2.5]),
    ...orielPlans.map((plan, i): NonNullable<PlacePlan['solids']>[number] => ['oriel-' + i, plan, 3]),
    ['wisteria', plot(lane(-9.05, -19.1), 0, 0.9, 0.9), 1.4],
  ],
}
export default plan
