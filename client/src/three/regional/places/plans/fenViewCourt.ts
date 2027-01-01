import type { Vec2 } from '../../../../geo'
import { planted, type Shrub } from '../../bramptonPlanting'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D08 B216. The clipped hedge stands back from the public towpath.
// Keep the opening at the existing private path w1312356648, including
// its turn. All the garden boundaries are estimates from the river views.
const house = frameAt([2831.2, -1861.9], Math.atan2(6.9, 25.5))
export const west: Vec2[] = [
  [2771.3, -1837.65],
  [2803.5, -1844.48],
]
export const east: Vec2[] = [[2811.4, -1846.6], [2815, -1847.36], [2825.9, -1850.73], house(-7, 6.7)]
export const wall = [house(-7, 6.7), house(-1.95, 6.7)]
export const pales = [{ line: [house(-1.95, 6.7), house(9.32, 6.7)], tint: '#cbaa7a' }]
export const shrubs: Shrub[] = [
  [2792.67, -1852.36, 2.04, '#567636'],
  [2791.53, -1851.8, 1.38, '#697d39'],
  [...house(2.67, 3.17), 1.88, '#405c2d'],
  [...house(4.2, 3.8), 1.18, '#6f883d'],
  [...house(10.29, 6.39), 1.55, '#596e32'],
  [...house(11.65, 5.96), 1.76, '#466936'],
  [...house(13.7, 6.37), 1.97, '#5e7b34'],
  [...house(15.77, 6.57), 1.53, '#779049'],
  [...house(18.21, 6.04), 1.9, '#58682e'],
  [...house(20.18, 6.03), 1.63, '#657a36'],
  [...house(23.65, 4.71), 1.94, '#657a36'],
]
const beds = planted(shrubs, pales)

export default {
  bounds: [2771, -1865, 2857, -1837],
  walls: [['west', west, 0.83, 1.32], ['east', east, 0.93, 1.58], ['brick', wall, 0.22, 0.68], ...beds.walls],
  solids: beds.solids,
  // EA 1 m last returns locate the crowns. Estimate the heights and
  // spread from John Sutton's summer and winter views across the Cam.
  trees: [
    [2814.6, -1865.7, 15.1, 7.9],
    [2817.3, -1853.4, 8.4, 6.8],
    [2827.6, -1886.8, 22.9, 5.7],
    [2821.7, -1855.8, 12.4, 8.4],
    [2832.5, -1855.3, 9.2, 4.4, 'Betula'],
    [2849.4, -1886.7, 15.6, 13.25, 'Salix'],
    [2870.8, -1868.5, 24.9, 3.28, 'Populus'],
    [2873.7, -1869.3, 26.2, 3.54, 'Populus'],
    [2877.1, -1872.3, 25.8, 3.09, 'Populus'],
    // Beyond the court, the west crown stands in w305740739 (F007).
    // TL4560 first returns locate three peaks missed by the lower returns.
    // Fit their spread and the estimated poplar height to both seasons.
    // https://www.geograph.org.uk/photo/8052233 (John Sutton, 20 May 2025)
    // https://www.geograph.org.uk/photo/8279205 (John Sutton, 26 March 2026)
    [2816.94, -1909.25, 25.3, 11.58],
    [2828, -1910.92, 36.8, 6.62, 'Populus'],
    [2833.91, -1907.74, 26.16, 13.25],
  ],
} satisfies PlacePlan
