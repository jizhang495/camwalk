import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'

// D08 G003. At each entrance a cattle grid and a pedestrian gate share
// a short fork. Leave the dark leaf open against the outer rail. The two
// ways by the Cam are too close for a full rail between them.
function entrance(at: Frame, edge: number, split: boolean) {
  return {
    at,
    leaf: [at(edge, -0.92), at(edge, 0.16)],
    flank: [at(0.76, -0.84), at(0.76, 0.84)],
    divider: split ? [at(-0.76, -0.83), at(-0.76, 0.83)] : [at(-0.75, 0.146)],
  }
}
export const river = entrance(frameAt([2696.15, -1781.75], 1.345), -1.89, false)
export const meadow = entrance(frameAt([2686.75, -1759.54], -0.532), -2.05, true)
export const finger: Vec2 = [2699.01, -1783.66]
export const fork: Vec2 = [2700.58, -1778.36]

// The first timber post meets the existing Jetty at w1009144102.
// Leave the inland turn off the little bridge clear to w1014634019.
export const timber: Vec2[] = [
  [2683.59, -1786.93],
  [2688.6, -1785.03],
]
export const outer: Vec2[] = [timber[1], [2694.66, -1782.81], river.flank[0]]
export const fence: Vec2[] = [
  [2686.48, -1774.83],
  [2688.82, -1777.99],
  [2690.51, -1777.8],
  [2691.29, -1777.35],
  [2682.93, -1762.19],
  meadow.leaf[0],
]
export const inner: Vec2[] = [
  fence[1],
  [2688.66, -1780.4],
  [2689.12, -1782.42],
  [2693.68, -1780.81],
  river.leaf[0],
]
export const returnRail = [fence[3], river.leaf[0]]
export const end: Vec2[] = [meadow.at(0.76, 0.09), [2688.23, -1758.74]]
const post = ([x, z]: Vec2): Vec2[] => [
  [x - 0.04, z],
  [x + 0.04, z],
]

export default {
  bounds: [2682, -1789, 2701, -1757],
  ways: ['w1009144100'],
  walls: [
    ['timber', timber, 0.11, 1.08],
    ['outer', outer, 0.065, 1.18],
    ['inner', inner, 0.065, 1.18],
    ['fence', fence, 0.11, 1.1],
    ['return', returnRail, 0.064, 1.18],
    ['n9261956234', river.flank, 0.085, 1.18],
    ['n9261956236', river.leaf, 0.1, 1.18],
    ['catch', post(river.divider[0]), 0.08, 1.18],
    ['finger', post(finger), 0.08, 2.52],
    ['fork', post(fork), 0.12, 0.59],
    ['n9351136113', meadow.flank, 0.085, 1.12],
    ['n9351136114', meadow.leaf, 0.1, 1.12],
    ['divider', meadow.divider, 0.085, 1.12],
    ['end', end, 0.11, 1.1],
  ],
} satisfies PlacePlan
