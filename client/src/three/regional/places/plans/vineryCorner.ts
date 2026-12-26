import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, post, type Yard } from '../../yardPlan'

// Front gardens and verge before the three homes at the corner of Vinery Road and Coldham's Lane.
// Low walls, bin store, verge, tree, sign and bollard are in Hugh Venables' view of 21 August 2024,
// https://www.geograph.org.uk/photo/7928845. Their places are scaled from it, good to about half a
// metre. The trunk stands where the survey of 11 December 2019 has a single tall point. The paths
// to the doors are estimates.

/** X along the front from Vinery Road, Z out to Coldham's Lane. */
export const corner = (x: number, z: number): Vec2 => [2423.5 - 0.68 * x + 0.7333 * z, 133.4 - 0.7333 * x - 0.68 * z]
/** Local +Z looks at the lane. */
export const yaw = Math.atan2(0.7333, -0.68)
const brick = 'paintedStock:#b9aea7',
  coping = 'stone:#a99f98'
const low = (from: number, to: number) => ({ kind: 'wall' as const, line: [corner(from, 3.4), corner(to, 3.4)], height: 0.95, tint: brick, coping })

export const yard: Yard = {
  paving: [
    { ring: [corner(0.1, 0.05), corner(13, 0.05), corner(13, 1.3), corner(0.1, 1.3)], finish: 'pavers:#948d88' },
    { ring: [corner(-1.2, 1.3), corner(1.2, 1.3), corner(1.2, 7.6), corner(-1.2, 7.6)], finish: 'pavers:#948d88' },
    { ring: [corner(3.05, 1.3), corner(3.95, 1.3), corner(3.95, 4.8), corner(3.05, 4.8)], finish: 'pavers:#948d88' },
    { ring: [corner(9.35, 1.3), corner(10.35, 1.3), corner(10.35, 4.8), corner(9.35, 4.8)], finish: 'pavers:#948d88' },
    { ring: [corner(1.2, 3.7), corner(13.4, 3.7), corner(13.4, 4.8), corner(1.2, 4.8)], finish: 'asphalt:#a5a19b' },
  ],
  edges: [low(1.3, 2), low(4, 9.3), low(10.4, 13.2)],
  shrubs: [
    ...([[2.4, 5.9, 0.9], [3.6, 6.4, 0.8], [4.7, 5.8, 1], [5.9, 6.3, 0.9], [7.1, 5.9, 1], [8.2, 6.4, 0.85], [9.3, 5.8, 1], [10.5, 6.2, 0.9], [11.7, 5.9, 0.8], [12.8, 6.3, 0.85]] as const).map(
      ([x, z, size], i): NonNullable<Yard['shrubs']>[number] => [...corner(x, z), size, ['#7c8a4c', '#5d7f45', '#a3a05c', '#8c8f58'][i % 4]]
    ),
  ],
}
/** Middle of the black bin store, the sign and the bollard. */
export const store: Vec2 = corner(2.5, 3.1)
export const sign: Vec2 = corner(-1.6, 6.7)
export const bollard: Vec2 = corner(-0.3, 7.7)

const { walls, solids } = guards(yard)
export default {
  bounds: [2414, 118, 2432, 134],
  trees: [[...corner(-1.8, 4), 10, 7]],
  walls: [...walls, ['store', [corner(2.05, 3.1), corner(2.95, 3.1)], 0.8, 1.05], ['verge', [corner(2, 6.1), corner(13.2, 6.1)], 1.3, 0.7]],
  solids: [...solids, ['sign', post(sign, 0.12), 2.6], ['bollard', post(bollard, 0.24), 1]],
} satisfies PlacePlan
