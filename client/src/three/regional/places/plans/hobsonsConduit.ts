import type { Vec2 } from '../../../../geo'
import { waterEdges, type Reach } from '../../brooksideBanks'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Brookside and Lensfield Road, on garden w206540639. N Chadwick,
// 28 July 2023, https://www.geograph.org.uk/photo/7856976.
// Two EA returns on TL4055 (11 December 2019) reach 15.55 m ODN
// at Z 679.9. Estimate the plan and bearing from the west face.
export const centre: Vec2 = [334.9, 679.99]
export const baseYaw = (-71 * Math.PI) / 180
export const baseWidth = 2.67
export const board = frameAt(centre, baseYaw)(0.101, 2.23)

// The 1 m returns locate the bed around 10.86 m ODN. Follow those banks,
// then narrow into the existing brooksideNorth profile at its first section.
// As on the next reach, drape the water over the game's coarser terrain.
export const pool: Reach[] = [
  [
    [336.85, 671.94, 4.94, 0.11],
    [335.74, 675.6, 5.16, 0.14],
    [335.28, 678.6, 4.32, 0.14],
    [335.22, 681.7, 4.2, 0.14],
    [335.15, 684.6, 3.82, 0.14],
    [335.12, 688.3, 3.7, 0.16],
    [335.78, 690.6, 4.94, 0.17],
    [335.85, 695.35, 4.88, 0.14],
    [336.34, 697.48, 0.4, 0.025],
  ],
]
export const retaining: Vec2[] = pool[0].slice(0, 5).map(([x, z, w]) => [x + w / 2 + 0.13, z])
// Stop inside the garden, leaving both raised footways and their corner clear.
export const iron: Vec2[] = [
  [332.45, 671.68],
  [340.96, 671.68],
  [340.08, 686.28],
]

export default {
  bounds: [329, 671, 342, 698],
  walls: [
    ['rail', iron, 0.076, 1.49],
    ['bank', retaining, 0.25, 0.31],
  ],
  solids: [
    ...waterEdges(pool),
    ['platform', plot(centre, baseYaw, baseWidth, baseWidth), 5.46],
    ['panel', plot(board, baseYaw, 0.91, 0.25), 0.69],
  ],
  // The east-bank canopy reaches over the water in summer. EA returns
  // exceed 3.6 m from x334.72 to x343.72 at z684. Estimate the spread.
  trees: [[338.83, 684.24, 9.49, 8.6]],
} satisfies PlacePlan
