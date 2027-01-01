import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// At the ramp, a rail either side of the door into No. 12. The
// approach and garage are private. Keep the full width of the path
// from Carisbrooke Road beyond the front of the site.
export const left: Vec2[] = [
  [-605.615, -2295.043],
  [-602.481, -2292.639],
]
export const right: Vec2[] = [
  [-604.901, -2295.974],
  [-601.766, -2293.571],
]

// Cambridge CC orders 121800–121808, Fontwell Avenue. The cherry
// by No. 21 has a crown at about 3.6 m in the 2022 composite. Heights
// and the location of the smaller crab apple are estimates.
// https://www.cambridge.gov.uk/media/sqjbrirj/tree-work-schedule-2225-compressed.pdf#page=39
export default {
  bounds: [-619, -2300, -567, -2276],
  trees: [
    // Tall crown behind No. 13, near the position of a recorded birch.
    [-594.03, -2322.57, 9.81, 5.75],
    [-637.8, -2216.9, 3.77, 3.05],
    [-633.75, -2224.66, 3.27, 2.77],
    [-622.02, -2240.21, 3.69, 4.18],
    [-610.84, -2254.89, 3.28, 2.48],
  ],
  walls: [
    ['rampL', left, 0.066, 0.96],
    ['rampR', right, 0.066, 0.96],
  ],
} satisfies PlacePlan
