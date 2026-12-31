import type { PlacePlan } from '../../places'
import { pubPoint, yaw } from '../../redLionPlan'
import { guards, parked, plot, post, type Quad } from '../../yardPlan'

// The lane w951685517 opens onto the pub car park off w108883394.
// https://www.geograph.org.uk/photo/7300907 and its reverse
// https://www.geograph.org.uk/photo/7651644. Occupancy is illustrative.
export const verge = [pubPoint(-6.04, 5.17), pubPoint(-2.79, 3.48), pubPoint(0.42, 1.24)]
export const bollards = [8.3, 10, 11.7].map((x) => pubPoint(x, 11.86 - 0.216 * x))
export const beds = [pubPoint(5.8, 10.94), pubPoint(14.3, 9.02)]
export const angle = yaw + Math.atan(0.216)
export const cars = [
  parked([-1504.55, 2646.91], [-1504.34, 2649], 0, 0.92),
  parked([-1481.9, 2645.1], [-1482.02, 2642], 3, 0.95),
]

export default {
  bounds: [-1522, 2630, -1464, 2650],
  // Estimate the leaf-on spreads from EA TL4055 first returns and
  // Geograph 7549766. Keep the stems clear of the car park aisle,
  // FP 2 and the north wall of w179316416. The smaller tree in the
  // second bed shares the planter's solid.
  trees: [
    [-1495.78, 2646.2, 8.01, 7.53],
    [-1484.9, 2646.25, 10.49, 9.63],
    [-1473.7, 2645.35, 8.8, 9.11],
    [-1465.4, 2634.5, 12.13, 11.72],
  ],
  walls: [['verge', verge, 0.79, 1.21]],
  solids: [
    ...bollards.map((p, i): [string, Quad, number] => ['bollard-' + i, post(p, 0.15), 0.91]),
    ...beds.map((p, i): [string, Quad, number] => ['bed-' + i, plot(p, angle, 2.45, 1.08), 0.97]),
    ...guards({ cars }).solids,
  ],
} satisfies PlacePlan
