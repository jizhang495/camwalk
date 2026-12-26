import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { piers } from '../../honeyHillPlan'
import { plot } from '../../yardPlan'

// Honey Hill from the green to the old school, and the pavements round The Punter.
// The painter in places/honeyHill.ts lists the photographs. Places were read from
// them in the three frames below, to about 0.4 m.
const frame =
  ([x, z]: Vec2, [c, s]: Vec2) =>
  (u: number, out: number): Vec2 => [x + u * c - out * s, z + u * s + out * c]
/** Metres up the lane from the pavement of Northampton Street, then towards the green. */
export const lane = (s: number, right: number): Vec2 => [-271.7 - 0.727 * s + 0.6866 * right, -730.6 - 0.6866 * s - 0.727 * right]
/** Metres along the pub from its yard gate, then out towards Pound Hill. */
export const pub = frame([-297.4, -728.2], [0.7257, 0.688])
/** Metres along the front of the house from the pub, then out towards the green. */
export const house = (u: number, out: number): Vec2 => [-280.9 + 0.693 * u + 0.7208 * out, -728 - 0.7208 * u + 0.693 * out]

/** Stone with the name of the lane, across the cobbles between the house and the footway. */
export const nameStone = { at: lane(4.7, 1.32), yaw: Math.atan2(0.7208, 0.693), wide: 1.5, deep: 0.2, high: 0.78 }
/** Two shut leaves of iron bars, from the corner stack to the pub. */
export const gate: Vec2[] = [pub(-2.46, -0.32), pub(-0.02, -0.32)]
export const gateHigh = 2.05
export const pots: [at: Vec2, wide: number][] = [
  [pub(3.4, 0.34), 0.46],
  [pub(5.6, 0.34), 0.42],
]
/** Canted bays of the pub, by their middle along the front. The figures are those of blocks/w146355866.ts. */
const bays = [1.6, 7.45].map((x) => [pub(x - 1, 0), pub(x + 1, 0), pub(x + 0.63, 0.45), pub(x - 0.63, 0.45)] as const)
/** Low box of old boards before the back gate of the pub. */
export const crate = { at: house(0.05, 0.66), yaw: Math.atan2(0.7208, 0.693), wide: 1.95, deep: 0.7, high: 0.92 }
export const bench = { at: pub(-4.6, 0.36), yaw: Math.atan2(-0.688, 0.7257), wide: 1.35, deep: 0.44 }
export const pole: Vec2 = pub(-2.7, -18.18)
export const lamp: Vec2 = lane(7.4, 3.72)
export const bollard: Vec2 = lane(6.3, 3.3)
/** Low dry-stone wall that steps down from the lamp to the wall round the green. */
export const steps: [line: Vec2[], high: number][] = [
  [[lane(8.6, 4.05), lane(6.6, 4.65)], 0.62],
  [[lane(6.6, 4.65), lane(4.6, 5.35)], 0.48],
  [[lane(4.6, 5.35), [-269.1, -736.5]], 0.36],
]
/** Edge of the cobbles along the flagged footway. */
export const kerb: Vec2[] = [
  lane(1.9, 3.9),
  lane(2.7, 3),
  lane(4.2, 2.42),
  lane(7, 2.2),
  lane(12, 1.8),
  lane(17.2, 1.45),
  lane(26, 0.92),
  lane(37, 0.28),
]
/** Wall side of the cobbles, and the far side of the footway. */
export const walls: Vec2[] = [lane(37, -1.78), [-297, -752.1], [-294.2, -749.5], [-284.6, -740.7], [-275.9, -733.2]]
export const verge: Vec2[] = [lane(37, 1.66), [-294.4, -754.2], [-282.2, -744.5], lane(17, 3.1), lane(12, 3.45), lane(8.6, 3.88), lane(6.6, 4.48), lane(4.6, 5.18), [-269.2, -736.35], [-268.6, -735.9]]
export const parasol: Vec2 = pub(-1.35, -4.1)

const plan: PlacePlan = {
  bounds: [-312, -759, -264, -714],
  ways: ['w146623241'],
  trees: [[...house(4.3, 1.75), 16, 13, 'Acer']],
  walls: [
    ['gate', gate, 0.1, gateHigh],
    ...steps.map(([line, high], i): NonNullable<PlacePlan['walls']>[number] => ['step-' + i, line, 0.34, high + 0.05]),
    ...piers.map(({ line }, i): NonNullable<PlacePlan['walls']>[number] => ['pier-' + i, line, 0.36, 2.6]),
  ],
  solids: [
    ['stone', plot(nameStone.at, nameStone.yaw, nameStone.wide, nameStone.deep), nameStone.high],
    ['crate', plot(crate.at, crate.yaw, crate.wide, crate.deep), crate.high],
    ['bench', plot(bench.at, bench.yaw, bench.wide, bench.deep), 0.8],
    ...pots.map(([at, wide], i): NonNullable<PlacePlan['solids']>[number] => ['pot-' + i, plot(at, 0, wide, wide), 1.1]),
    ...bays.map(([a, b, c, d], i): NonNullable<PlacePlan['solids']>[number] => ['bay-' + i, [a, b, c, d], 2.6]),
    ['pole', plot(pole, 0, 0.26, 0.26), 6],
    ['lamp', plot(lamp, 0, 0.18, 0.18), 3.6],
    ['bollard', plot(bollard, 0, 0.3, 0.3), 0.95],
  ],
}
export default plan
