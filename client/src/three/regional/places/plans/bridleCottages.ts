import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Nos 3, 10 and 12 Bridle Way. Leave a gap from the road on each
// side. In particular, the mapped bend passes close to No 3.
export const rail: Vec2[] = [
  [-2064.15, 2495.22],
  [-2063.94, 2501.25],
  [-2064.85, 2511.02],
  [-2065.31, 2517.06],
]
export const side: Vec2[] = [
  [-2056.63, 2502.08],
  [-2056.99, 2504.42],
  [-2056.31, 2511.35],
  [-2056.41, 2517.21],
]
export const shoulder: Vec2[] = [
  [-1964.18, 2505.5],
  [-1965.54, 2505.691],
  [-1967.841, 2506.41],
  [-1969.434, 2507.286],
]
export const privet: Vec2[] = [
  [-1967.77, 2505.6],
  [-1971.13, 2507.02],
  [-1974.73, 2508.58],
  [-1977.89, 2509.23],
]
export const low: Vec2[] = [
  [-1979.77, 2509.71],
  [-1981.32, 2508.987],
  [-1985.17, 2508.776],
  [-1988.12, 2509.11],
]
export const gate: Vec2[] = [privet[3], [-1978.16, 2510.111]]
export const bike: Vec2 = [-2064.19, 2507.22]
const white = -Math.atan2(0.1, 7.6)
const porch = frameAt([-2063.1, 2501.3], white)
export default {
  bounds: [-2081, 2476, -1963, 2520],
  homes: ['w179425597', 'w201629955', 'w201629952'],
  walls: [
    ['paddock', rail, 0.139, 1.43],
    ['side', side, 0.824, 1.874],
    ['shoulder', shoulder, 1.305, 2.091],
    ['privet', privet, 0.784, 1.804],
    ['gate', gate, 0.081, 1.189],
    ['clipped', low, 0.524, 1.619],
  ],
  solids: [
    ['porch', plot(porch(4.527, 0.641), white, 2.536, 1.282), 2.486],
    ['cycle', plot(bike, -0.096, 0.317, 1.756), 1.036],
  ],
} satisfies PlacePlan
