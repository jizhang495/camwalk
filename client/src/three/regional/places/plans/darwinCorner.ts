import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { guards, offset, type Yard } from '../../yardPlan'

// Barton Road w55217343 at King's Road w3997892. Map the flush crossing
// n570062315 and opposing stop lines n8979773006/7 onto the simplified way.
// The signal on the corner is further from the crossing than its opposite.
export const axis: Vec2[] = [
  [-923.2, 789.8],
  [-869.5, 795.5],
]
export const crossing = 43.58
export const at = (s: number, r: number) => offset(axis, crossing + s, r)
export const heads = [at(-6.27, 4.36), at(2.65, -4.42)]
export const lamp = at(2.18, 5.83)
export const limit: Vec2 = [-888.34, 805.23]

// The flats have a low hedge. The corner of the old public house and the
// full frontage of the parking bay face hardstanding, not front gardens.
export const verge: Yard = {
  edges: [
    {
      kind: 'leaves',
      line: [
        [-874.77, 802.89],
        [-869.14, 803.49],
        [-865.1, 803.97],
      ],
      depth: 0.91,
      height: 1.27,
      tint: '#506235',
      sprays: 5,
    },
  ],
  paving: [
    {
      ring: [
        [-887.94, 799.35],
        [-877.5, 800.49],
        [-877.1, 804.95],
        [-880.19, 804.24],
        [-885.14, 803.62],
        [-892.87, 833.35],
        [-895.27, 832.91],
        [-887.2, 807.15],
      ],
      finish: 'asphalt:#897d75',
      y: -0.024,
    },
  ],
}

export default {
  bounds: [-896, 787, -864, 834],
  walls: guards(verge).walls,
  solids: [
    ...solids.posts('signal', heads, 0.13, 3.95),
    ...solids.posts('lamp', [lamp], 0.17, 8.16),
    ...solids.posts('limit', [limit], 0.1, 2.51),
  ],
} satisfies PlacePlan
