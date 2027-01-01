import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, type Yard } from '../../yardPlan'

// Edge 3 is the hipped classroom, edge 14 the ceremony room facing
// Olive. Keep the whole length of the service drive w128216385 open.
export const yaw = Math.atan2(-1.4, 15.3)
export const at = frameAt([721.1, -1672.4], yaw)
export const west = Math.atan2(-13.1, -15.6)
export const garden = frameAt([735.9, -1705.4], west)
export const pergola = garden(18.64, 5.96)
export const seat = garden(18.64, 6.54)
export const posts = [garden(16.92, 5.22), garden(20.36, 5.22), garden(16.92, 6.7), garden(20.36, 6.7)]
export const rack = at(-0.72, -3.39)
export const court: Yard = {
  cars: [parked(at(-10.17, 5.22), at(-7.37, 2.56), 6, 0.96)],
  edges: [{ kind: 'board', line: [garden(13.12, 7.14), garden(23.96, 7.14)], height: 1.63, tint: '#99714a' }],
}
const { walls, solids } = guards(court)

export default {
  bounds: [701, -1705, 741, -1663],
  homes: ['w179453983'],
  // EA TL4555 first returns behind the ceremony garden. Canopy centres
  // and heights are measured. Spreads and the white-barked tree are estimates.
  trees: [
    [748.11, -1708.29, 11.97, 10.5],
    [743.85, -1699.41, 9.42, 5.8],
    [758.76, -1695.97, 10.93, 7.4],
    [766.38, -1682.74, 12.89, 6.9, 'Betula'],
    [771.02, -1670.6, 17.79, 12.6],
  ],
  walls,
  solids: [
    ...solids,
    ['rack', plot(rack, yaw, 0.78, 2.26), 0.48],
    ['bench', plot(seat, west, 1.64, 0.46), 0.92],
    ...posts.map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      `post-${i}`,
      plot(p, west, 0.125, 0.125),
      2.28,
    ]),
  ],
} satisfies PlacePlan
