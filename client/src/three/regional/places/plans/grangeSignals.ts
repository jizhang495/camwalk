import type { Vec2 } from '../../../../geo'
import { ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Westbound on w169131674. Zero at Grange Road (w3997905), positive
// stations on the far side of the junction up to the repeater heads.
// N Chadwick, 14 January 2017. Estimate spacings from the signal heads
// and the end of the short lay-by. Lamps south of the road, drives and
// garden hedges are already in ladyMargaret.
// https://www.geograph.org.uk/photo/5377278
// https://www.geograph.org.uk/photo/5377279
const axis = ruler([
  [-562.1, -750.1],
  [-683.9, -776.8],
  [-749.2, -797.2],
])
export const at = (s: number, r: number) => axis.at(s + axis.long, r)
export const along = (s: number) => axis.yaw(s + axis.long)
export const heads: Vec2[] = [
  [-10.45, -4.58],
  [-10.62, 0],
  [-5.89, 0.11],
  [-6.4, 4.48],
  [7.6, -4.57],
  [9, 4.52],
]
export const lamps: Vec2[] = [
  [-151.2, 4.63],
  [-110.8, 4.57],
  [-78.4, 4.55],
  [-42, 4.62],
  [12.4, 4.58],
]
export const reflectors: Vec2[] = [
  [-157.8, -4.46],
  [-154.2, 4.45],
  [-6.08, -4.51],
  [6.25, -4.49],
]
export const markers = [at(-11.8, 0), at(-5.28, 0.1)]
export default {
  bounds: [-770, -817, -588, -739],
  solids: [
    ...solids.posts(
      'signal',
      heads.map(([s, r]) => at(s, r)),
      0.15,
      4
    ),
    ...solids.posts(
      'lamp',
      lamps.map(([s, r]) => at(s, r)),
      0.18,
      8.4
    ),
    ...solids.posts(
      'post',
      reflectors.map(([s, r]) => at(s, r)),
      0.13,
      0.94
    ),
    ...solids.posts('keep-left', markers, 0.33, 1.08),
  ],
  walls: [
    // Keep the guards on the narrow crown between the car tracks.
    ['near', [at(-11.94, -0.275), at(-9.93, -0.275)], 0.06, 0.97],
    ['far', [at(-6.28, 0.325), at(-5.15, 0.325)], 0.06, 0.97],
    // Return of the timber fence on Grange Road, short of the drive.
    [
      'corner',
      [
        [-744.5, -782],
        [-739.2, -782.3],
      ],
      0.16,
      1.93,
    ],
    // The opposite corner, set back behind the shared path w1113776300.
    [
      'return',
      [
        [-756.42, -785.36],
        [-758.3, -786.6],
        [-761.5, -790.5],
        [-765.6, -792.6],
        [-768.6, -793.5],
      ],
      1.15,
      2.28,
    ],
    [
      'south',
      [
        [-742.9, -780.4],
        [-739.8, -780.1],
      ],
      2,
      4.7,
    ],
    [
      'north',
      [
        [-722.3, -802.6],
        [-732.6, -805.6],
        [-745.7, -810.2],
        [-759.2, -814],
      ],
      2.5,
      5.2,
    ],
    [
      'evergreen',
      [
        [-650.6, -783.7],
        [-674.6, -791.1],
      ],
      2.4,
      4.6,
    ],
  ],
  // Fill gaps in the row of deciduous trees on the near verge and the
  // dark evergreen screen across the road. Positions and sizes estimated
  // between the drives and existing crowns in the TL4055 laser survey.
  trees: [
    [-624, -756.8, 12.4, 8.4],
    [-638.8, -760.6, 10.7, 7.3],
    [-656, -763.5, 12.7, 8.1],
    [-679.8, -768.5, 10.8, 7.7],
    [-726.7, -781.7, 11, 7.2],
    [-744.4, -809.7, 11.7, 10, 'Taxus'],
    [-738.1, -807.9, 13, 10.4, 'Taxus'],
    [-728.4, -805.3, 11.5, 8.8],
    [-710.2, -802.1, 13.2, 10.8, 'Taxus'],
    [-673.3, -790.6, 12.1, 9.7],
    [-643.4, -782.7, 10, 7.4],
    [-615, -775.7, 12, 8],
  ],
} satisfies PlacePlan
