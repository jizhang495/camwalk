import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// w3997889 joins the University Library drive to Burrell’s Walk w42691276.
// X runs east along the Walk. Positive local Z points back into the drive.
// Estimate the fence position from the kerb and the October 2021 gate view.
export const gate: Vec2 = [-599.16, -190.55]
export const yaw = -Math.atan(0.084)
const at = frameAt(gate, yaw)

// Open the gateway to 1.76 m for riders. Setting its centre 14 cm east
// of the mapped centreline keeps the walking grid inside the right jamb.
// The single west leaf stands open on the library side.
const half = 0.88
export const jamb = half + 0.025, edge = jamb + 0.345, end = 5.53
export const openLeaf = 2 * half
export const threshold = [at(-edge, -0.78), at(-edge, 0.79), at(edge, 0.79), at(edge, -0.78)]
// A rounded return from the yellow lines to the gully and grass verge.
export const westKerb: Vec2[] = [
  [-604.61, -188.03], [-603.35, -187.92], [-602.81, -187.78], [-602.41, -187.6],
  [-602.22, -187.38], [-602.12, -187.12], [-602.08, -186.61], [-601.96, -186.37],
  [-601.62, -186.11], [-601.31, -185.92], [-601.09, -185.69],
]
// Meet lernerGrounds at its northern edge and follow the west edge
// for 81 cm. The other end joins the cycle path behind the open leaf.
export const apron: Vec2[] = [
  at(-edge, -1.19), at(edge, -1.19), at(edge, -0.12), at(4.97, -0.12),
  [-594.48, -188.75], [-596.78, -186.18], [-597.5, -185.87], [-597.5, -186.5],
  [-601.1, -186.5], ...[...westKerb].reverse(), at(-5.38, -0.12), at(-edge, -0.12),
]
export const hedgeLine = [at(-10.6, -5.24), at(10.6, -5.24)]
export const eastBed = [at(2.95, 0.44), at(5.69, 0.4)]

export default {
  bounds: [-611, -201, -587, -185],
  ways: ['w3997889'],
  // The 2021 view gives the silhouettes either side of the crest. Use
  // the shared cedar, column and broadleaf forms as estimates of species.
  trees: [
    [-608.8, -200.2, 12.5, 11.4, 'Cedrus'],
    [-602, -199.5, 6.8, 3.1, 'Carpinus'],
    [-595.2, -200, 4.9, 5.5],
    [-592.6, -198, 6.3, 6.7, 'Quercus ilex'],
    [-593.5, -188.8, 7.7, 6.6, 'Platanus'],
  ],
  walls: [
    ['west', [at(-end, 0), at(-edge, 0)], 0.29, 1.73],
    ['east', [at(edge, 0), at(end, 0)], 0.29, 1.73],
    ['west-standard', [at(-edge, 0), at(-half, 0)], 0.093, 2.29],
    ['east-standard', [at(half, 0), at(edge, 0)], 0.093, 2.29],
    ['open-leaf', [at(-jamb, 0), at(-jamb, openLeaf)], 0.054, 2.18],
    ['garden', hedgeLine, 0.86, 1.95],
    ['east-bed', eastBed, 0.67, 0.95],
    ['ivy', [at(-5.07, 0.19), at(-4.45, 0.19)], 0.62, 2.5],
  ],
} satisfies PlacePlan
